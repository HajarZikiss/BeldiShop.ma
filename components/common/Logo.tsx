import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ className = "h-12", showText = true, variant = 'dark' }) => {
  const beldiColor = variant === 'light' ? 'text-white' : 'text-[#1E2A5E]';
  const maColor = variant === 'light' ? 'text-white/70' : 'text-[#84A94D]';

  return (
    <div className={`flex items-center gap-3 w-max ${className}`}>
      <svg viewBox="0 0 500 500" className="h-full w-auto flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background Circle */}
        <circle cx="250" cy="250" r="210" fill="#1E2A5E" />
        
        {/* Golden Moorish Arch - Refined Shape */}
        <path d="M250 85C190 85 145 140 145 230V430H355V230C355 140 310 85 250 85Z" fill="#E8A33E" />
        <path d="M250 110C205 110 170 160 170 235V410H330V235C330 160 295 110 250 110Z" fill="white" />
        
        {/* Green Star (Hexagram) */}
        <path d="M250 155L270 195H315L285 225L295 270L250 245L205 270L215 225L185 195H230L250 155Z" 
          stroke="#84A94D" strokeWidth="8" strokeLinejoin="round" fill="none" />
        
        {/* Small Cart inside star */}
        <path d="M242 205H262L258 220H246L242 205Z" fill="#1E2A5E" />
        <path d="M242 205L238 198H234" stroke="#1E2A5E" strokeWidth="2" />
        <circle cx="248" cy="225" r="2.5" fill="#1E2A5E" />
        <circle cx="256" cy="225" r="2.5" fill="#1E2A5E" />

        {/* The Stylized 'B' - Bold and Italicized */}
        <path d="M210 260C210 235 230 220 265 220C305 220 330 245 330 280C330 315 305 340 265 340H210V260ZM210 340H285C335 340 365 375 365 425C365 475 330 500 275 500H150L210 340Z" fill="#1E2A5E" />
        
        {/* Double Swoosh Element */}
        <path d="M90 350C160 280 320 320 380 360" stroke="#F39C12" strokeWidth="12" strokeLinecap="round" />
        <path d="M100 365C170 295 330 335 390 375" stroke="#1E2A5E" strokeWidth="6" strokeLinecap="round" />
      </svg>
      
      {showText && (
        <div className="flex flex-col whitespace-nowrap">
          <div className="flex items-baseline text-3xl font-bold tracking-tight">
            <span className={beldiColor}>Beldi</span>
            <span className="text-[#F39C12]">Shop</span>
            <span className={`${maColor} font-medium`}>.ma</span>
          </div>
          {/* Accent Line */}
          <div className="h-1 w-2/3 bg-gradient-to-r from-[#F39C12] to-transparent rounded-full -mt-1 opacity-80"></div>
        </div>
      )}
    </div>
  );
};