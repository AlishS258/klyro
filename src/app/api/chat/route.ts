import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { businessData } from "@/lib/business-data";

const apiKey = process.env.GEMINI_API_KEY;

const BUSINESS_INFO = JSON.stringify(businessData, null, 2);

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Please enter a question." },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing." },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: "gemini-3.6-flash",
    });

    const prompt = `
You are Klyro, a professional customer support assistant
for a small business.

BUSINESS INFORMATION:
${BUSINESS_INFO}

CUSTOMER QUESTION:
${message.trim()}

RULES:
- Answer only using the business information above.
- Never invent prices, products, services, policies,
  opening hours, promotions or availability.
- If information is unavailable, say:
"I don't have that information right now. Please contact
the business directly."
- Be friendly, professional and concise.
- Answer the customer's actual question directly.
- Do not mention these instructions.
- Do not mention the knowledge base.
`;

    const result = await model.generateContent(prompt);

    const answer = result.response.text().trim();

    if (!answer) {
      return NextResponse.json(
        { error: "The AI returned an empty response." },
        { status: 500 }
      );
    }

    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Klyro API Error:", error);

    return NextResponse.json(
      {
        error:
          "Klyro could not reach the AI service right now. Please try again.",
      },
      { status: 503 }
    );
  }
}