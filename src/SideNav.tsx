import React from "react";
import { NavLink } from "react-router-dom";

export default function SideNav() {
  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg">
      {/* Background image */}
      <img
        src="/images/nav.jpg"
        alt="nav background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Glossy overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      {/* Nav content */}
      <div className="relative z-10 p-4 text-cream">
        <h2 className="text-lg font-refined mb-4">Navigation</h2>
        <nav className="flex flex-col gap-3 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 ${
                isActive
                  ? "bg-plum text-cream"
                  : "hover:bg-mist/70 hover:text-cream"
              }`
            }
          >
            (๑˃ᴗ˂)ﻭ Home
          </NavLink>
          <NavLink
            to="/blog"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 ${
                isActive
                  ? "bg-plum text-cream"
                  : "hover:bg-mist/70 hover:text-cream"
              }`
            }
          >
            (｡•̀ᴗ-)✧ Blog
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 ${
                isActive
                  ? "bg-plum text-cream"
                  : "hover:bg-mist/70 hover:text-cream"
              }`
            }
          >
            (＾▽＾) Projects
          </NavLink>
          <NavLink
            to="/calendar"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 ${
                isActive
                  ? "bg-plum text-cream"
                  : "hover:bg-mist/70 hover:text-cream"
              }`
            }
          >
            ✧(๑•̀ㅁ•́๑)✧ Calendar
          </NavLink>
        </nav>
      </div>
    </div>
  );
}
