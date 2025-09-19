import React from "react";

const schedule = {
  Monday: [
    { time: "13:10 – 14:20", subject: "MATH 122", room: "Remote", icon: "📖" },
    { time: "19:00 – 20:00", subject: "KTP Workshop", room: "Molinaroli", icon: "🌿" },
  ],
  Tuesday: [
    { time: "11:40 – 12:55", subject: "CSCE 242", room: "IBM", icon: "💻" },
    { time: "13:24 – 14:30", subject: "CSCE 247", room: "Main", icon: "💻" },
  ],
  Wednesday: [
    { time: "13:10 – 14:20", subject: "MATH 122", room: "Remote", icon: "📖" },
    { time: "19:00 – 20:00", subject: "KTP Workshop", room: "Molinaroli", icon: "🌿" },
  ],
  Thursday: [
    { time: "11:40 – 12:55", subject: "CSCE 242", room: "IBM", icon: "💻" },
    { time: "13:24 – 14:30", subject: "CSCE 247", room: "Main", icon: "💻" },
  ],
  Friday: [
    { time: "13:10 – 14:20", subject: "MATH 122", room: "Remote", icon: "📖" },
  ],
};

// pastel backgrounds for each column
const pastelColors = [
  "bg-cream",
  "bg-mist",
  "bg-lightgray",
  "bg-[#E8DFF5]", // soft lavender
  "bg-[#FDE2E4]", // soft pink
];

export default function Schedule() {
  return (
    <div>
      <h2 className="text-xl font-refined text-plum mb-4">(っ´▽`)っ Weekly Schedule</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {Object.entries(schedule).map(([day, classes], idx) => (
          <div
            key={day}
            className={`rounded-xl shadow p-4 flex flex-col gap-3 ${pastelColors[idx % pastelColors.length]}`}
          >
            <h3 className="font-bold text-plum text-lg mb-2">{day}</h3>
            <ul className="space-y-2 text-sm">
              {classes.map((cls, i) => (
                <li
                  key={i}
                  className="bg-white/70 rounded-lg p-3 shadow-sm flex flex-col"
                >
                  <span className="font-semibold text-taupe">
                    {cls.icon} {cls.subject}
                  </span>
                  <span className="text-xs">{cls.time}</span>
                  <span className="text-xs italic">{cls.room}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
