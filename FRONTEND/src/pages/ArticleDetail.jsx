import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const ArticleDetail = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:4000/api/article/${id}`).then((res) => {
      setArticle(res.data);
    });
  }, [id]);

  if (!article) return <p>Loading...</p>;

  return (
    <div className="bg-white shadow-lg rounded-xl p-6">
      <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
      <p className="text-gray-700 mb-6">{article.summary}</p>
      {article.sources?.map((src, idx) => (
        <a
          key={idx}
          href={src.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-blue-600 hover:underline"
        >
          Source: {src.source_name}
        </a>
      ))}
      <div className="mt-6">
        <Link
          to="/"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default ArticleDetail;
