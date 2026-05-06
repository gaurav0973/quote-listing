import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function App() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    async function fetchQuotes() {
      try {
        const { data } = await api.get("/quotes");

        setQuotes(data.data.data);
      } catch (error) {
        console.log(error);
      }
    }

    fetchQuotes();
  }, []);

  if (!quotes.length) {
    return (
      <div className="h-screen flex items-center justify-center text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      <h1 className="text-4xl font-bold text-center mb-10">
        Quotes Gallery ✨
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        
        {quotes.map((quote) => (
          <div
            key={quote.id}
            className="bg-white p-6 rounded-2xl shadow"
          >
            <p className="text-lg text-gray-800 leading-relaxed">
              “{quote.content}”
            </p>

            <div className="mt-5">
              <p className="font-semibold text-gray-700">
                — {quote.author}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                Length: {quote.length}
              </p>

              <p className="text-sm text-gray-400">
                Added: {quote.dateAdded}
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}