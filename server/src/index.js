const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const { PrismaClient } = require("@prisma/client");

dotenv.config();

const app = express();
const prisma = new PrismaClient();

const {
  SERVER_PORT = 4000,
  CLIENT_URL = "http://localhost:3000",
  JWT_SECRET = "dev_secret",
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_CALLBACK_URL,
} = process.env;

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json({ limit: "50mb" }));
app.use(cookieParser());
app.use(passport.initialize());

function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: "7d",
  });
}

function setAuthCookie(res, token) {
  res.cookie("session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function requireAuth(req, res, next) {
  const token = req.cookies?.session;
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    return next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

const googleEnabled =
  Boolean(GOOGLE_CLIENT_ID) &&
  Boolean(GOOGLE_CLIENT_SECRET) &&
  Boolean(GOOGLE_CALLBACK_URL);

if (googleEnabled) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: GOOGLE_CLIENT_ID,
        clientSecret: GOOGLE_CLIENT_SECRET,
        callbackURL: GOOGLE_CALLBACK_URL,
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value?.toLowerCase() || null;
          const googleId = profile.id;

          // 1) Avval googleId bo‘yicha qidiramiz
          let user = await prisma.user.findUnique({
            where: { googleId },
          });

          // 2) Agar topilmasa, email bo‘yicha qidiramiz
          if (!user && email) {
            const byEmail = await prisma.user.findUnique({
              where: { email },
            });
            if (byEmail) {
              // email mavjud, googleId ni bog‘laymiz
              user = await prisma.user.update({
                where: { id: byEmail.id },
                data: { googleId },
              });
            }
          }

          // 3) Hali ham topilmasa, yangi user yaratamiz
          if (!user) {
            user = await prisma.user.create({
              data: {
                email: email || `google_${googleId}@example.com`,
                googleId,
              },
            });
          }

          return done(null, user);
        } catch (error) {
          return done(error);
        }
      }
    )
  );
}

app.post("/auth/register", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password || password.length < 6) {
    return res.status(400).json({ error: "Email yoki parol noto'g'ri" });
  }
  const normalized = String(email).toLowerCase();

  const existing = await prisma.user.findUnique({ where: { email: normalized } });
  if (existing) {
    return res.status(409).json({ error: "Bu email allaqachon bor" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email: normalized, passwordHash },
  });

  const token = signToken(user);
  setAuthCookie(res, token);
  return res.json({
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    avatarUrl: user.avatarUrl,
  });
});

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "Email va parol kerak" });
  }
  const normalized = String(email).toLowerCase();
  const user = await prisma.user.findUnique({ where: { email: normalized } });
  if (!user || !user.passwordHash) {
    return res.status(401).json({ error: "Login yoki parol noto'g'ri" });
  }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return res.status(401).json({ error: "Login yoki parol noto'g'ri" });
  }
  const token = signToken(user);
  setAuthCookie(res, token);
  return res.json({
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    avatarUrl: user.avatarUrl,
  });
});

app.get("/auth/me", requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) return res.status(401).json({ error: "User not found" });
  return res.json({
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    avatarUrl: user.avatarUrl,
  });
});

app.post("/auth/logout", (req, res) => {
  res.clearCookie("session");
  return res.json({ ok: true });
});

app.put("/auth/profile", requireAuth, async (req, res) => {
  const { displayName, avatarUrl } = req.body || {};
  try {
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: { displayName, avatarUrl },
    });
    return res.json({
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      avatarUrl: user.avatarUrl,
    });
  } catch (error) {
    console.error("Profile update error:", error);
    return res.status(500).json({ error: "Failed to update profile" });
  }
});

app.get("/auth/google", (req, res, next) => {
  if (!googleEnabled) {
    return res.status(400).json({
      error: "Google auth sozlanmagan. GOOGLE_CLIENT_ID/SECRET ni kiriting.",
    });
  }
  return passport.authenticate("google", { scope: ["profile", "email"] })(
    req,
    res,
    next
  );
});

app.get(
  "/auth/google/callback",
  (req, res, next) => {
    if (!googleEnabled) {
      return res.redirect(`${CLIENT_URL}/login?login=google_missing`);
    }
    return passport.authenticate("google", {
      session: false,
      failureRedirect: CLIENT_URL,
    })(req, res, next);
  },
  (req, res) => {
    const token = signToken(req.user);
    setAuthCookie(res, token);
    return res.redirect(`${CLIENT_URL}/dashboard?login=success`);
  }
);

app.get("/progress/load", requireAuth, async (req, res) => {
  const trackId = req.query.trackId;
  if (!trackId) return res.status(400).json({ error: "trackId kerak" });

  const record = await prisma.progress.findUnique({
    where: { userId_trackId: { userId: req.user.id, trackId } },
  });

  return res.json({ data: record?.dataJson || null });
});

app.post("/progress/save", requireAuth, async (req, res) => {
  const { trackId, data } = req.body || {};
  if (!trackId || !data) {
    return res.status(400).json({ error: "trackId va data kerak" });
  }

  const record = await prisma.progress.upsert({
    where: { userId_trackId: { userId: req.user.id, trackId } },
    update: { dataJson: data },
    create: { userId: req.user.id, trackId, dataJson: data },
  });

  return res.json({ ok: true, id: record.id });
});

app.get("/", (req, res) => {
  res.json({ ok: true });
});

app.listen(SERVER_PORT, () => {
  console.log(`Auth server running on http://localhost:${SERVER_PORT}`);
});
