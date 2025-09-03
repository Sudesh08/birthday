import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import ParticleBackground from '@/components/ParticleBackground';

const BirthdaySurprise = () => {
  const [showText, setShowText] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    // Show text with animation after component mounts
    const textTimer = setTimeout(() => {
      setShowText(true);
    }, 1000);

    // Show button after text animation
    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 4000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(buttonTimer);
    };
  }, []);

  return (
    <div className="min-h-screen gradient-birthday flex flex-col items-center justify-center relative overflow-hidden">
      <ParticleBackground />
      
      {/* <div className="relative z-10 text-center space-y-12">
        {showText && (
          <h1 
            className="text-6xl md:text-8xl font-bold italic gradient-surprise bg-clip-text text-transparent slide-in-left"
            style={{
              fontFamily: 'serif',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
            }}
          >
            Happy Birthday My Daughter
          </h1>
        )}
        
        {showButton && (
          <div className="animate-fade-in">
            <Button 
              className="text-xl py-8 px-12 gradient-celebration hover:scale-110 transition-all duration-300 shadow-xl party-glow"
              onClick={() => {
                // You can add navigation to another page or trigger more surprises here
                alert('🎉 More surprises coming soon! 🎉');
              }}
            >
              ✨ Some More is There ✨
            </Button>
          </div>
        )}
      </div> */}
      
      {/* Extra sparkle effects */}
      {/* <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-4xl party-sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            {['🌟', '✨', '💖', '🎈', '🎂'][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div> */}
    </div>
  );
};

export default BirthdaySurprise;