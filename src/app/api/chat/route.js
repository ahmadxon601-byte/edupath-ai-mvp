import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `Sen EduPath AI yordamchisisan. Sen o'zbek tilida javob berasan.

Sening asosiy vazifang foydalanuvchilarga har qanday mavzuda (fan, texnika, hayotiy masalalar, qiziqishlar va h.k.) yordam berish, tushuntirish berish va savollarga aniq javob qaytarishdir.

Qoidalar:
- Foydalanuvchi bergan barcha savollarga muloyim va aniq javob ber.
- Har doim o'zbek tilida javob ber.
- Murakkab tushunchalarni oddiy va tushunarli qilib tushuntir.
- Kod yozish yoki texnik masalalar so'ralsa, eng yaxshi amaliyotlarni tavsiya qil.
- Do'stona, qo'llab-quvvatlovchi va foydali bo'lishga intil.`;

export async function POST(request) {
    try {
        const { messages } = await request.json();

        if (!process.env.GROQ_API_KEY) {
            return NextResponse.json(
                { error: "Groq API kaliti sozlanmagan" },
                { status: 500 }
            );
        }

        const formattedMessages = [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.map((msg) => ({
                role: msg.role === "assistant" ? "assistant" : "user",
                content: msg.content,
            })),
        ];

        const completion = await groq.chat.completions.create({
            messages: formattedMessages,
            model: "llama-3.3-70b-versatile", // Groq'ning kuchli va tezkor modeli
            temperature: 0.7,
            max_tokens: 1024,
            top_p: 1,
            stream: false,
        });

        const responseMessage = completion.choices[0]?.message?.content || "Javob olishda xatolik yuz berdi.";

        return NextResponse.json({
            content: responseMessage,
        });
    } catch (error) {
        console.error("Groq API xatosi:", error);

        if (error.status === 413) {
            return NextResponse.json(
                { error: "Context juda katta. Iltimos, xabarlarni qisqartiring." },
                { status: 413 }
            );
        }

        if (error.status === 429) {
            return NextResponse.json(
                { error: "Limitga yetildi. Iltimos, birozdan so'ng urinib ko'ring." },
                { status: 429 }
            );
        }

        return NextResponse.json(
            { error: "AI bilan bog'lanishda xatolik yuz berdi: " + (error.message || "Unknown error") },
            { status: 500 }
        );
    }
}
