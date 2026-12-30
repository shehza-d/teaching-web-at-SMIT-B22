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

  console.log("bahar ka console 111111111111111");

  useEffect(() => {
    getQuote();
    console.log("use effect ka code");
  }, []);

  console.log("bahar ka console 2222222222222");
  getQuote();

  return (
    <div>
      <button onClick={getQuote}>next</button>
      <p>{quote}</p>
    </div>
  );
}

export default App;
