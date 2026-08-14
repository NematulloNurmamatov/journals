"use client";

import React from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface TimerDisplayProps {
  timeLeft: TimeLeft;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft }) => {
  return (
    <div className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-l from-[#D1D3D3] to-[#CEE2F1] px-1.5 py-1 md:gap-2 md:px-3 md:py-1.5">
      <div className="text-center">
        <div className="text-base leading-none font-semibold text-[#273B4A] md:text-lg">
          {String(timeLeft.days).padStart(2, "0")}
        </div>
        <div className="text-xs font-normal text-[#2C3E50] md:text-sm">Kun</div>
      </div>

      <div className="h-3 w-px bg-[#2C3E50] md:h-4 lg:h-5.5"></div>

      <div className="text-center">
        <div className="text-base leading-none font-semibold text-[#273B4A] md:text-lg">
          {String(timeLeft.hours).padStart(2, "0")}
        </div>
        <div className="text-xs font-normal text-[#2C3E50] md:text-sm">Soat</div>
      </div>

      <div className="h-3 w-px bg-[#2C3E50] md:h-4 lg:h-5.5"></div>

      <div className="text-center">
        <div className="text-base leading-none font-semibold text-[#273B4A] md:text-lg">
          {String(timeLeft.minutes).padStart(2, "0")}
        </div>
        <div className="text-xs font-normal text-[#2C3E50] md:text-sm">Minut</div>
      </div>

      <div className="h-3 w-px bg-[#2C3E50] md:h-4 lg:h-5.5"></div>

      <div className="text-center">
        <div className="text-base leading-none font-semibold text-[#273B4A] md:text-lg">
          {String(timeLeft.seconds).padStart(2, "0")}
        </div>
        <div className="text-xs font-normal text-[#2C3E50] md:text-sm">Sekund</div>
      </div>
    </div>
  );
};

export default TimerDisplay;
