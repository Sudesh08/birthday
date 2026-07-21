import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CountdownTimer from '@/components/CountdownTimer';
import { useToast } from '@/hooks/use-toast';

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = () => {
    toast({
      title: "🎉 Happy Birthday!",
      description: "Welcome to your magical surprise ✨",
    });

    navigate('/surprise-waiting');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-rose-900 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 text-xl animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            {Math.random() > 0.5 ? "💖" : "✨"}
          </div>
        ))}
      </div>

      <Card className="w-full max-w-md relative z-10 rounded-2xl border-0 shadow-2xl bg-white/10 backdrop-blur-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-pink-400 via-rose-500 to-fuchsia-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(236,72,153,0.7)]">
            🎂 Happy Birthday Preety 🎂
          </CardTitle>

          <p className="mt-3 bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 bg-clip-text text-transparent text-lg font-medium">
            A little surprise is waiting just for you 💖
          </p>
        </CardHeader>

        <CardContent>
          <div className="mb-6">
            <CountdownTimer />
          </div>

          <Button
            onClick={handleSubmit}
            className="w-full text-lg py-6 bg-gradient-to-r from-pink-500 via-rose-600 to-purple-600 rounded-xl font-semibold hover:scale-105 hover:shadow-[0_0_25px_rgba(236,72,153,0.8)] transition-all duration-300"
          >
            ✨ Unlock the Birthday Magic ✨
          </Button>

          <div className="text-center text-sm mt-6 text-white/80 italic">
            <p>Click the button to begin your birthday surprise 💕</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;