// services/aiSummarize.js
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const summarizeArticle = async (text) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are an expert summarizer." },
        { role: "user", content: `Summarize the following article in 2-3 sentences:\n\n${text}` },
      ],
    });

    const summary = completion.choices[0].message.content;
    return summary;
  } catch (error) {
    console.error("Error summarizing article:", error);
    throw error;
  }
};

export default summarizeArticle;
