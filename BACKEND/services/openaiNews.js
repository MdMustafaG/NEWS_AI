import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export default async function generateOpenAINews(topic = "latest technology") {
  try {
    console.log("🔑 API Key Loaded:", process.env.OPENAI_API_KEY ? "✅ Yes" : "❌ No");
    console.log("📰 Generating news for:", topic);

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful news generator. Provide short, clear, factual news summaries." },
        { role: "user", content: `Write a short news article about: ${topic}. Include a title and a summary.` }
      ],
      max_tokens: 250,
    });

    const content = completion.choices[0].message.content.trim();
    const lines = content.split("\n").filter(Boolean);

    return {
      title: lines[0] || "AI News",
      summary: lines.slice(1).join(" ") || content,
      sources: [{ source_name: "AI Generator", url: "https://openai.com" }]
    };
  } catch (error) {
    console.error("❌ OpenAI API failed:", error.message);
    throw error;
  }
}
