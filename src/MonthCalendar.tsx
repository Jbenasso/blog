import React, { useState } from "react";
import Calendar, { CalendarProps } from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./monthCalendar.css"; // 👈 whimsical green styles

// react-calendar value type
type Value = CalendarProps["value"];

type EventType = {
  date: Date;
  title: string;
};

export default function MonthCalendar() {
  const [date, setDate] = useState<Value>(new Date());
  const [events, setEvents] = useState<EventType[]>([]);

  // Handle date selection
  const handleChange: CalendarProps["onChange"] = (value) => {
    setDate(value);
  };

  // Add event when clicking a day
  const onDateClick = (clickedDate: Date) => {
    const title = prompt("Enter event title:");
    if (title) {
      setEvents([...events, { date: clickedDate, title }]);
    }
  };

  return (
    <div>
      <Calendar
        onChange={handleChange}
        value={date}
        onClickDay={(value) => {
          if (value instanceof Date) {
            onDateClick(value);
          }
        }}
        tileContent={({ date: tileDate, view }) => {
          if (view === "month") {
            const hasEvent = events.some(
              (ev) => ev.date.toDateString() === tileDate.toDateString()
            );
            return hasEvent ? <div className="event-dot">🌸</div> : null;
          }
          return null;
        }}
        className="custom-calendar"
      />

      {/* Optional: list of events below */}
      {events.length > 0 && (
        <div className="mt-4 bg-lightgray rounded-lg shadow p-3 text-sm">
          <h3 className="font-bold mb-2 text-plum">Upcoming Events</h3>
          <ul className="space-y-1">
            {events.map((ev, i) => (
              <li key={i}>
                <span className="font-semibold">{ev.date.toDateString()}:</span>{" "}
                {ev.title}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
