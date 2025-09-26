// routes/articleRoutes.js
import express from "express";
import Article from "../models/articleModel.js";
import generateOpenAINews from "../services/openaiNews.js";

const router = express.Router();

// GET all articles
router.get("/articles", async (req, res) => {
  try {
    const articles = await Article.find().sort({ createdAt: -1 });
    res.json(articles);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch articles" });
  }
});

// ✅ GET dummy articles (for testing frontend)
router.get("/dummy", (req, res) => {
  res.json([
    {
      title: "Dummy Headline 1",
      summary: "This is a dummy summary for testing frontend display.",
      source_name: "Dummy Source",
      url: "https://example.com/1"
    },
    {
      title: "Dummy Headline 2",
      summary: "Another placeholder article while API is offline.",
      source_name: "Dummy Source",
      url: "https://example.com/2"
    }
  ]);
});

// POST AI-generated article
router.post("/ai-add", async (req, res) => {
  try {
    const topic = req.body.topic || "latest technology news";
    const news = await generateOpenAINews(topic);

    const articleData = {
      title: news.title || "AI News",
      summary: news.summary || news.content || "No summary available.",
      source_name: news.source || "AI Generator",
      url: news.url || "https://example.com"
    };

    const article = await Article.create(articleData);
    res.status(201).json({ article });
  } catch (error) {
    console.error("Failed to generate AI news:", error);
    res
      .status(500)
      .json({ message: "Failed to generate AI news", error: error.message });
  }
});

export default router;
