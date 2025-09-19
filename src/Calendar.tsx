import { useState } from "react";

export default function Calendar() {
  const today = new Date();
  const [date] = useState(today.toDateString());

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="text-lg font-bold mb-2">ヽ(´▽`)/ Calendar</h3>
      <p className="text-gray-700">Today is:</p>
      <p className="text-blue-600 font-semibold">{date}</p>
    </div>
  );
}
