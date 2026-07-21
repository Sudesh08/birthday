import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import leftDecor from "../img/img30.jpeg"
import rightDecor from "../img/img40.jpeg"

const SurpriseWaiting = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-surprise flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="floating-particles">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="text-center space-y-8 relative z-10">
        <Card className="bg-card/95 backdrop-blur-md border-2 border-birthday-gold/40 shadow-2xl max-w-lg mx-auto">
          <CardContent className="p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-6">
                {/* Left image */}
                <img
                  src={leftDecor}
                  alt="Left Decor"
                  className="w-16 h-24 object-contain drop-shadow-lg"
                />

                {/* Center emoji */}
                <div className="text-6xl">🎁</div>

                {/* Right image */}
                <img
                  src={rightDecor}
                  alt="Right Decor"
                  className="w-16 h-24 object-contain drop-shadow-lg"
                />
              </div>


              <h1 className="text-4xl font-bold text-purple-600">
                There is a Surprise waiting for you!
              </h1>


              <div className="text-2xl space-x-2">
                <span className="party-sparkle">🎉</span>
                <span className="party-sparkle">✨</span>
                <span className="party-sparkle">🎈</span>
                <span className="party-sparkle">🎂</span>
                <span className="party-sparkle">💖</span>
              </div>

              <p className="text-lg text-muted-foreground">
                💖 Teri bestie ne tere liye dil se ek bahut hi special surprise tayyar kiya hai! 🎂✨ 👑💕
              </p>
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={() => navigate('/birthday-surprise')}
          className="text-xl py-8 px-12 gradient-celebration hover:scale-110 transition-all duration-300 shadow-xl party-glow"
        >
          🎊 CLICK HERE TO SEE YOUR SURPRISE! 🎊
        </Button>

        <div className="text-base font-semibold text-foreground/80">
          <p>✨ Made with love by your Bestie ✨</p>
        </div>

      </div>
    </div>
  );
};

export default SurpriseWaiting;