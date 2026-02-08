import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function requireSession(nextPath = "/") {
  const store = await cookies();
  const session = store.get("session");
  if (!session?.value) {
    const target = encodeURI(nextPath || "/");
    redirect(`/login?next=${target}`);
  }
}
