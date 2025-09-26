// services/newsFetcher.js

const fetchSampleNews = async () => {
  // Example: return static news articles
  const sampleArticles = [
    {
      title: "Tech Giant Releases New AI Model",
      summary: "The tech giant has launched a new AI model that is faster and more efficient.",
      sources: [
        { source_name: "TechCrunch", url: "https://techcrunch.com" },
        { source_name: "The Verge", url: "https://www.theverge.com" },
      ],
    },
    {
      title: "Global Economy Shows Signs of Recovery",
      summary: "Economists report positive indicators showing that the global economy is recovering post-pandemic.",
      sources: [
        { source_name: "BBC News", url: "https://www.bbc.com/news" },
        { source_name: "Reuters", url: "https://www.reuters.com" },
      ],
    },
  ];

  return sampleArticles;
};

export default fetchSampleNews;
