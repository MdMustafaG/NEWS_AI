import React, { useState, useEffect } from "react";

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch latest news from backend
  const fetchArticles = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/latest");
      const data = await res.json();
      setArticles(data.articles || []);
    } catch (err) {
      console.error("Error fetching articles:", err);
      alert("Failed to fetch news.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  // Generate AI news (fetch from NewsAPI + OpenAI)
  const generateAINews = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/ai-add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: "technology" }), // You can change topic
      });

      const data = await res.json();
      if (res.ok) {
        setArticles(data.articles || []);
        alert(data.message || "News generated successfully!");
      } else {
        console.error("Failed to generate AI news:", data.error);
        alert("⚠️ Failed to generate news");
      }
    } catch (err) {
      console.error("Error generating AI news:", err);
      alert("⚠️ Failed to generate news");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Latest News</h1>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          onClick={generateAINews}
        >
          Generate AI News
        </button>
      </div>

      {loading ? (
        <p>Loading news...</p>
      ) : articles.length === 0 ? (
        <p>No news available. Click "Generate AI News" to add some!</p>
      ) : (
        <div className="grid gap-6">
          {articles.map((a, i) => (
            <div key={i} className="border p-4 rounded shadow hover:shadow-lg transition">
              <h2 className="text-xl font-semibold mb-2">{a.title}</h2>
              <p className="text-gray-700 mb-2">{a.summary}</p>
              <a
                href={a.url}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 underline"
              >
                {a.source_name}
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
