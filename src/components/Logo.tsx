import React from 'react';

const UCCentreLogo = ({ className = "h-12 w-auto", textColor = "text-blue-900" }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <svg
        viewBox="0 0 80 80"
        className="h-12 w-12 mr-3"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Circle - California Gold */}
        <circle
          cx="40"
          cy="40"
          r="38"
          fill="url(#goldGradient)"
          stroke="url(#blueGradient)"
          strokeWidth="2"
        />
        
        {/* Inner Shield */}
        <path
          d="M20 25 L40 15 L60 25 L60 50 C60 60 40 70 40 70 C40 70 20 60 20 50 L20 25 Z"
          fill="url(#blueGradient)"
          stroke="#FFD700"
          strokeWidth="1"
        />
        
        {/* Book Symbol */}
        <rect
          x="30"
          y="30"
          width="20"
          height="15"
          rx="2"
          fill="white"
          opacity="0.9"
        />
        <line x1="35" y1="33" x2="45" y2="33" stroke="#1E40AF" strokeWidth="1"/>
        <line x1="35" y1="36" x2="45" y2="36" stroke="#1E40AF" strokeWidth="1"/>
        <line x1="35" y1="39" x2="42" y2="39" stroke="#1E40AF" strokeWidth="1"/>
        
        {/* California Bear Silhouette */}
        <path
          d="M35 50 C33 50 32 51 32 52 C32 53 33 54 35 54 L37 54 C37 55 38 56 40 56 C42 56 43 55 43 54 L45 54 C47 54 48 53 48 52 C48 51 47 50 45 50 L35 50 Z"
          fill="#FFD700"
        />
        
        {/* Stars */}
        <polygon
          points="25,20 26,22 28,22 26.5,23.5 27,25 25,24 23,25 23.5,23.5 22,22 24,22"
          fill="#FFD700"
        />
        <polygon
          points="55,20 56,22 58,22 56.5,23.5 57,25 55,24 53,25 53.5,23.5 52,22 54,22"
          fill="#FFD700"
        />
        
        {/* Gradients */}
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="50%" stopColor="#FFA500" />
            <stop offset="100%" stopColor="#FF8C00" />
          </linearGradient>
          <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="50%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>
      </svg>
      
      <div className="flex flex-col">
        <div className={`font-bold text-xl ${textColor} leading-tight`}>
          University of California
        </div>
        <div className={`font-semibold text-sm ${textColor.replace('900', '600')} tracking-wide`}>
          CENTRE
        </div>
      </div>
    </div>
  );
};

export default UCCentreLogo;