import { Link } from "react-router";
import { useState, useEffect } from "react";
import  ErrorAlert from './ErrorAlert'

export default function ListOfArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  //get articles from backend
  const getAricles = async () => {
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5001/api/articles", {
        method: "GET",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }

      setArticles(data.message)
    } catch (err) {
      setError("Cant reach the server, Plz try again");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAricles()
  }, []);



  console.log("articles :",articles)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-brand">Your articles</h1>
        <Link to="/ingest" className="btn">
          Create new article
        </Link>
      </div>

      {
        loading === true && <p className="text-sm text-gray-700">Loading articles.....</p>
      }

      <ErrorAlert message={error} />

      {!loading && !error && articles.length === 0 ? (
        <p className="text-sm text-gray-700">No articles yet</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <li key={article._id} className="card flex flex-col gap-3">
              <h2 className="text-lg font-semibold">{article.title}</h2>
              <p className="flex-1 text-sm text-gray-600">{article.preview}</p>
              <Link to={`/articles/${article._id}`} className="btn self-end">
                View
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
