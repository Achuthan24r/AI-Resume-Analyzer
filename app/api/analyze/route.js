import { NextResponse } from "next/server";
import OpenAI from "openai";
import pdf from "pdf-parse";
import { connectDB } from "@/lib/mongodb";
import Resume from "@/models/Resume";

export async function POST(req) {
  try {
    await connectDB();

    const formData = await req.formData();
    const file = formData.get("file");

    const buffer = Buffer.from(await file.arrayBuffer());
    const data = await pdf(buffer);

    const resumeText = data.text;

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = `
    Analyze this resume and return JSON:
    {
      "skills": [],
      "missingSkills": [],
      "atsScore": number,
      "suggestions": []
    }

    Resume:
    ${resumeText}
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const resultText = completion.choices[0].message.content;
    const result = JSON.parse(resultText);

    const saved = await Resume.create({
      originalText: resumeText,
      ...result,
    });

    return NextResponse.json(saved);

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Analysis failed" },
      { status: 500 }
    );
  }
}
