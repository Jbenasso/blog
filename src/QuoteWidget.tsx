import { useEffect, useState } from "react";

export default function QuoteWidget() {
  const [quote, setQuote] = useState("Loading...");

  useEffect(() => {
    fetch("https://api.quotable.io/random")
      .then((res) => res.json())
      .then((data) => setQuote(data.content));
  }, []);

  return (
    <div className="bg-[#B0C4B1] text-[#4A5759] p-4 rounded-xl shadow">
      <h3 className="text-sm font-bold mb-2">(•̀ᴗ•́)و ̑̑ Quote of the Day</h3>
      <p className="text-sm italic">“{quote}”</p>
    </div>
  );
}
