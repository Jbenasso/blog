import React from "react";
import SideNav from "./SideNav";
import Spotify from "./Spotify";
import ArchedNavStack from "./ArchedNavStack";
import MonthCalendar from "./MonthCalendar";
import Schedule from "./Schedule";
import WeatherWidget from "./WeatherWidget";
import QuoteWidget from "./QuoteWidget";

export default function App() {
  return (
    <div className="relative min-h-screen bg-cream text-taupe font-refined overflow-x-hidden">
      {/* Thin top bar */}
      <div className="w-full bg-white h-6 shadow-sm"></div>

      {/* Banner */}
      <div className="w-full h-48 md:h-64 overflow-hidden">
        <img
          src="/images/banner.jpg"
          alt="banner"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Page Title */}
      <h1 className="text-4xl font-refined ml-8 mt-6">Home</h1>

      {/* Main grid: Sidebar | Content */}
      <div className="max-w-screen-xl mx-auto grid grid-cols-[220px_1fr] gap-8 px-8 pb-12 relative">
        {/* Sidebar */}
        <aside className="flex flex-col gap-6 sticky top-28 h-fit">
          {/* Glossy nav */}
          <div className="relative rounded-xl overflow-hidden shadow-lg">
            <img
              src="/images/nav.jpg"
              alt="nav background"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <SideNav />
            </div>
          </div>

          {/* Spotify */}
          <div className="bg-lightgray rounded-xl shadow p-4">
            <Spotify />
          </div>

          {/* Decorative arches */}
          <ArchedNavStack
            items={[
              { imageUrl: "/images/arch1.jpg", label: "Arch 1" },
              { imageUrl: "/images/arch2.jpg", label: "Arch 2" },
              { imageUrl: "/images/arch3.jpg", label: "Arch 3" },
              { imageUrl: "/images/arch4.jpg", label: "Arch 4" },
            ]}
          />
        </aside>

        {/* Middle + Right as nested grid */}
        <div className="grid grid-rows-[auto_auto_auto_auto] gap-6 w-full">
          {/* Row 1: Calendar + Right widgets */}
          <div className="grid grid-cols-2 gap-6">
            {/* Glossy Calendar with extra widgets */}
            <div className="relative rounded-xl overflow-hidden shadow-lg h-fit">
              <img
                src="/images/calendar1.jpg"
                alt="calendar background"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
              <div className="relative z-10 p-4 text-cream">
                <h2 className="text-xl font-refined mb-4">Monthly Calendar</h2>
                <MonthCalendar />

                {/* Extra widgets under calendar */}
                <div className="mt-4 grid grid-cols-1 gap-4">
                  {/* Habit Tracker */}
                  <div className="bg-lightgray/80 rounded-lg p-3 shadow text-taupe">
                    <h3 className="font-bold text-sm mb-2">(ง •̀_•́)ง Habits</h3>
                    <ul className="space-y-1 text-sm">
                      <li><input type="checkbox" className="mr-2" /> Drink Water</li>
                      <li><input type="checkbox" className="mr-2" /> Study</li>
                      <li><input type="checkbox" className="mr-2" /> Walk Outside</li>
                    </ul>
                  </div>

                  {/* Important Dates */}
                  <div className="bg-lightgray/80 rounded-lg p-3 shadow text-taupe">
                    <h3 className="font-bold text-sm mb-2">✧･ﾟ Important Dates</h3>
                    <ul className="space-y-1 text-sm">
                      <li>09/20 – Project Deadline</li>
                      <li>09/25 – Midterm Exam</li>
                      <li>10/01 – Group Presentation</li>
                    </ul>
                  </div>

                </div>
              </div>
            </div>

            {/* Right widgets */}
            <div className="flex flex-col gap-6">
              <div className="bg-lightgray rounded-xl shadow p-4 h-24">
                <QuoteWidget />
              </div>

              {/* Glossy Weather */}
              <div className="relative rounded-xl overflow-hidden shadow h-48 flex items-center justify-between p-6 text-white">
                <img
                  src="/images/weather.jpg"
                  alt="weather background"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
                <WeatherWidget />
              </div>

              {/* Gallery */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  "/images/square1.jpg",
                  "/images/square2.jpg",
                  "/images/square3.jpg",
                  "/images/square4.jpg",
                ].map((src, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl overflow-hidden shadow h-28"
                  >
                    <img
                      src={src}
                      alt={`gallery-${idx}`}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Mini banner under calendar */}
          <div className="rounded-xl overflow-hidden shadow h-32 col-span-2">
            <img
              src="/images/banner2.jpg"
              alt="mini banner"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* Row 3: Flowers under mini banner */}
          <div className="grid grid-cols-2 gap-6 col-span-2">
            <div className="rounded-xl overflow-hidden shadow h-56">
              <img
                src="/images/flower1.jpg"
                alt="flower1"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow h-56">
              <img
                src="/images/flower2.jpg"
                alt="flower2"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>

          {/* Row 4: Weekly Schedule spanning both */}
          <div className="bg-lightgray rounded-xl shadow-lg p-4 col-span-2">
            <Schedule />
          </div>
        </div>
      </div>

      {/* Decorative butterfly column */}
      <div className="hidden xl:flex flex-col gap-6 absolute top-[32rem] right-8 w-40">
        {[
          "/images/butterfly1.jpg",
          "/images/butterfly2.jpg",
          "/images/butterfly3.jpg",
          "/images/butterfly4.jpg",
        ].map((src, idx) => (
          <div
            key={idx}
            className="rounded-xl overflow-hidden shadow h-40 transition-transform duration-500 hover:rotate-3 hover:-translate-y-2"
          >
            <img
              src={src}
              alt={`butterfly-${idx}`}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
