import { NextResponse } from "next/server";
import { ai } from "@/lib/gemini";
import { ANALYZE_PROMPT }
  from "@/prompts/analyzePrompt";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const history = messages
  .map(
    (msg: {
      role: string;
      content: string;
    }) => {
      if (msg.role === "user") {
        return `利用者: ${msg.content}`;
      }

      return `AI: ${msg.content}`;
    }
  )
  .join("\n");

    const prompt = `
${ANALYZE_PROMPT}

【会話履歴】

${history}
`;

    const response =
      await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
      });

    const text = response.text
  ?.replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

console.log("Gemini Response");
console.log(text);

const result = JSON.parse(text!);

return NextResponse.json(result);
  } catch (error) {
  console.error("Analyze Error:", error);

  return NextResponse.json(
    {
      error: String(error),
    },
    {
      status: 500,
    }
  );
}
}