import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";

function App() {
  const [quote, setQuote] = useState("");

  const getQuote = async () => {
    const API = "https://api.quotable.kurokeita.dev/api/quotes/random";

    const response = await axios(API);

    console.log("Response: ", response.data.quote.content);

    const quoteText = response.data.quote.content;

    setQuote(quoteText);
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <div>
      <p>{quote}</p>
    </div>
  );
}

export default App;
// "It is better to understand a little than to misunderstand a lot."
