import React from 'react';

interface CountdownTimerProps {
  seconds: number;
  maxSeconds?: number;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  seconds,
  maxSeconds = 7,
}) => {
  // Color progression based on seconds left
  let numberColor = '#f0f0f0';
  if (seconds <= 4 && seconds > 2) numberColor = '#f39c12';
  else if (seconds === 2) numberColor = '#e67e22';
  else if (seconds === 1) numberColor = '#e74c3c';
  else if (seconds <= 0) numberColor = '#ff0000';

  // SVG circular ring calculation (r = 44, circum = 2 * PI * 44 ≈ 276.46)
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const progressRatio = Math.max(0, Math.min(1, seconds / maxSeconds));
  // Depletes clockwise: offset goes from 0 (full) to circumference (empty)
  const strokeDashoffset = circumference * (1 - progressRatio);

  return (
    <div className="w-full flex flex-col items-center justify-center my-4 py-4 px-6 rounded-2xl relative overflow-hidden bg-[#12121a]/90 border border-[#e74c3c]/30 shadow-2xl">
      {/* Subtle dark red radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(231,76,60,0.12)_0%,_transparent_70%)] pointer-events-none" />

      {/* SVG Ring & Countdown Container */}
      <div className="relative w-32 h-32 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background track circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="#1e1e2e"
            strokeWidth="5"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke={numberColor}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              transition: 'stroke-dashoffset 1s linear, stroke 0.3s ease',
            }}
          />
        </svg>

        {/* Large Centered Number */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span
            className={`font-bebas text-5xl sm:text-[72px] leading-none transition-colors duration-300 ${
              seconds === 0 ? 'timer-pulse-0' : ''
            }`}
            style={{ color: numberColor }}
          >
            {seconds}
          </span>
        </div>
      </div>

      {/* Label */}
      <span className="font-inter text-[11px] text-[#888899] uppercase tracking-[0.2em] font-semibold mt-2 relative z-10">
        SECONDS TO DECIDE
      </span>
    </div>
  );
};
