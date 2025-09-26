import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import axios from 'axios';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Health check
app.get('/', (req, res) => {
  res.send('✅ Backend server is running!');
});

// GET latest news (dummy initially)
app.get('/api/latest', (req, res) => {
  res.json({ articles: [] });
});

// POST /api/ai-add - fetch news from NewsAPI and summarize
app.post('/api/ai-add', async (req, res) => {
  try {
    const topic = req.body.topic || 'technology';

    // Fetch news from NewsAPI
    const newsRes = await axios.get(
      `https://newsapi.org/v2/everything?q=${encodeURIComponent(
        topic
      )}&pageSize=5&apiKey=${process.env.NEWSAPI_KEY}`
    );

    const articles = newsRes.data.articles || [];

    // Summarize each article safely
    const summarizedArticles = await Promise.all(
      articles.map(async (a) => {
        let summary = a.description || a.content || 'No summary available';

        // Only summarize if OPENAI_API_KEY exists
        if (process.env.OPENAI_API_KEY) {
          try {
            const aiSummary = await openai.chat.completions.create({
              model: 'gpt-3.5-turbo',
              messages: [
                {
                  role: 'system',
                  content:
                    'You are a helpful assistant. Summarize the news in 2-3 sentences.',
                },
                { role: 'user', content: summary },
              ],
              max_tokens: 150,
            });
            summary = aiSummary.choices[0].message.content || summary;
          } catch (err) {
            console.warn('OpenAI summarization failed, using original text.', err.message);
          }
        }

        return {
          title: a.title || 'No title',
          summary,
          source_name: a.source?.name || 'Unknown source',
          url: a.url || '#',
        };
      })
    );

    res.json({ message: 'News fetched successfully', articles: summarizedArticles });
  } catch (err) {
    console.error('Failed to fetch news:', err.message);
    res.status(500).json({ message: 'Failed to fetch news', error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
