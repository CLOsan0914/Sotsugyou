import { NextResponse } from "next/server";
import { ai } from "@/lib/gemini";
import { CAREER_PROMPT } from "@/prompts/careerPrompt";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type Progress = {
  interests: boolean;
  strengths: boolean;
  values: boolean;
  workStyle: boolean;
  companyCriteria: boolean;
};

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const history = messages
      .map(
        (msg: ChatMessage) =>
          `${msg.role}: ${msg.content}`
      )
      .join("\n");

    const prompt = `
${CAREER_PROMPT}

【会話履歴】

${history}

上記の会話履歴を分析し、
次のJSON形式のみで回答してください。

{
  "message": "利用者への返答",

  "progress": {
    "interests": false,
    "strengths": false,
    "values": false,
    "workStyle": false,
    "companyCriteria": false
  },

  "analysisReady": false
}

判定基準

interests
→ 興味関心が取得できた

strengths
→ 強みが取得できた

values
→ 価値観が取得できた

workStyle
→ 理想の働き方が取得できた

companyCriteria
→ 企業選びの軸が取得できた

全て true の場合

analysisReady = true

JSON以外は出力しないでください。
`;

    const response =
      await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
      });

    const text = response.text?.trim();

    let result;

    try {
      result = JSON.parse(text || "{}");
    } catch {
      return NextResponse.json({
        message:
          "申し訳ありません。回答の解析に失敗しました。",
        progress: {
          interests: false,
          strengths: false,
          values: false,
          workStyle: false,
          companyCriteria: false,
        },
        analysisReady: false,
      });
    }

    return NextResponse.json({
      message: result.message,

      progress:
        result.progress ??
        {
          interests: false,
          strengths: false,
          values: false,
          workStyle: false,
          companyCriteria: false,
        },

      analysisReady:
        result.analysisReady ?? false,
    });

  } catch (error: any) {
    console.error(
      "Gemini Error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "現在AIサーバーが混雑しています。しばらくしてから再度お試しください。",

        progress: {
          interests: false,
          strengths: false,
          values: false,
          workStyle: false,
          companyCriteria: false,
        },

        analysisReady: false,
      },
      {
        status: 500,
      }
    );
  }
}