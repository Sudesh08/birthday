import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CountdownTimer from '@/components/CountdownTimer';
import { useToast } from '@/hooks/use-toast';

const Login = () => {
  const [secretCode, setSecretCode] = useState('');
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!secretCode.trim()) {
      setError(true);
      toast({
        title: "💌 Hey bestie!",
        description: "Type the secret code before we open the magic ✨",
        variant: "destructive",
      });
      inputRef.current?.focus();
      return;
    }

    setError(false);

    if (secretCode === 'SudduPappa') {
      toast({ title: "🎉 Code Accepted!", description: "Welcome to your magical surprise ✨" });
      navigate('/surprise-waiting');
    } else {
      setError(true);
      setSecretCode('');
      toast({ title: "❌ Oops!", description: "That’s not the right code, bestie 💔", variant: "destructive" });
      inputRef.current?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-rose-900 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div key={i} className="absolute text-pink-300 text-xl animate-bounce"
               style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDuration: `${3 + Math.random() * 4}s` }}>
            {Math.random() > 0.5 ? "💖" : "✨"}
          </div>
        ))}
      </div>

      <Card className="w-full max-w-md relative z-10 rounded-2xl border-0 shadow-2xl bg-white/10 backdrop-blur-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-pink-400 via-rose-500 to-fuchsia-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(236,72,153,0.7)]">
            <span className="text-xl align-middle">🎂</span> Birthday Surprise Zone <span className="text-xl align-middle">🎂</span>
          </CardTitle>
          <p className="mt-3 bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 bg-clip-text text-transparent text-lg font-medium drop-shadow-[0_0_8px_rgba(244,114,182,0.6)]">
            Unlock your surprise with a secret code 💌
          </p>
        </CardHeader>

        <CardContent>
          <div className="mb-6">
            <CountdownTimer />
          </div>

          {/* Disable native form validation so our custom toast runs */}
          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="secretCode" className="block text-sm font-semibold mb-2 text-white tracking-wide">
                🔐 Enter Secret Code
              </label>
              <Input
                ref={inputRef}
                id="secretCode"
                type="password"
                value={secretCode}
                onChange={(e) => {
                  setSecretCode(e.target.value);
                  if (error && e.target.value.trim()) setError(false);
                }}
                placeholder="Type the magic word..."
                aria-invalid={error}
                className={`text-center text-lg py-3 tracking-wider bg-white/20 backdrop-blur-md rounded-xl text-white placeholder:text-white/50 focus:ring-2
                  ${error
                    ? "border-2 border-rose-500 focus:border-rose-500 focus:ring-rose-400"
                    : "border border-pink-300/40 focus:border-fuchsia-400 focus:ring-fuchsia-400"}`}
              />
              {error && (
                <p className="mt-2 text-sm text-rose-300">
                  Please enter the secret code 💗
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full text-lg py-6 bg-gradient-to-r from-pink-500 via-rose-600 to-purple-600 rounded-xl font-semibold hover:scale-105 hover:shadow-[0_0_25px_rgba(236,72,153,0.8)] transition-all duration-300"
            >
              ✨ Unlock the Birthday Magic ✨
            </Button>
          </form>

          <div className="text-center text-sm mt-6 text-white/80 italic">
            <p>Hint: It’s a mix of my name and our relationship. 😉</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
