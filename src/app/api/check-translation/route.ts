import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      promptText,
      studentAnswer,
      correctKo,
      correctRu,
      direction,
    }: {
      promptText: string;
      studentAnswer: string;
      correctKo?: string;
      correctRu?: string;
      direction: "ru_to_ko" | "ko_to_ru";
    } = body;

    if (!openai.apiKey) {
      return NextResponse.json(
        {
          error:
            "OPENAI_API_KEY не настроен. Добавьте его в переменные окружения.",
        },
        { status: 500 }
      );
    }

    const systemPrompt = `
Ты преподаватель корейского языка для русскоязычных студентов.
Оцени перевод студента по шкале от 0 до 1 и дай краткий, понятный комментарий на русском
с примерами естественных корейских выражений, если это нужно.
Ответь СТРОГО в формате JSON:
{"score":0.0,"feedback":"..."}
`;

    const userPrompt = `
Задание: ${promptText}
Направление: ${direction}
Пример правильного ответа (ko): ${correctKo || "(нет примера)"}
Пример правильного ответа (ru): ${correctRu || "(нет примера)"}
Ответ студента: ${studentAnswer}
`;

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
    });

    const text =
      response.output[0].content[0].type === "output_text"
        ? response.output[0].content[0].text
        : "{}";

    const data = JSON.parse(text);

    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Ошибка при проверке перевода." },
      { status: 500 }
    );
  }
}


