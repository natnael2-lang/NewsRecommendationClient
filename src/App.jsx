import { useState } from "react";

function App() {
  const [interests, setInterests] = useState("");
  const [articles, setArticles] = useState([]);

  const handleRecommend = async () => {
    const res = await fetch("http://localhost:8000/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ interests: interests.split(",") }),
    });
    const data = await res.json();
    setArticles(data);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">News Recommender</h1>
      <input
        type="text"
        placeholder="Enter interests separated by commas"
        value={interests}
        onChange={(e) => setInterests(e.target.value)}
        className="border p-2 w-full mb-4"
      />
      <button onClick={handleRecommend} className="bg-blue-500 text-white px-4 py-2 mb-4">
        Recommend
      </button>

      <div>
        {articles.map((a, idx) => (
          <div key={idx} className="border p-4 mb-2 rounded">
            <a href={a.url} target="_blank" className="font-bold text-blue-600">{a.title}</a>
            <p>{a.description}</p>
            <small>{a.source} | {a.category}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
