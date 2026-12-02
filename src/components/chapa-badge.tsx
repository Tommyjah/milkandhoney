import React from "react";

export function ChapaBadge() {
  return (
    <div className="flex items-center gap-2 px-1.5 py-1 rounded bg-[#00D023] text-white border border-[#00D023]">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4 flex-shrink-0"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5v-1L8 12h1.5v4h3v-3.5h2l1 1v3.5h1.5z" />
      </svg>
      <span className="text-sm font-bold tracking-wide">Chapa</span>
    </div>
  );
}
