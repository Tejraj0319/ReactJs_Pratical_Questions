import { useEffect, useState } from "react";
import "./RandomQuoteGenerator.css";

function RandomQuoteGenerator() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getQuote = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch("https://dummyjson.com/quotes/random");
      const data = await response.json();
      setQuote(data.quote);
      setAuthor(data.author);
    } catch (error) {
      setError("Failed to fetch quote");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <div className="app">
      <div className="quote-card">
        <h1>Random Quote</h1>

        {loading ? (
          <p className="loading">Loading...</p>
        ) : (
          <>
            <p className="quote">"{quote}"</p>

            <p className="author">- {author}</p>
          </>
        )}

        {error && <p className="error">{error}</p>}

        <button onClick={getQuote}>New Quote</button>
      </div>
    </div>
  );
}

export default RandomQuoteGenerator;
