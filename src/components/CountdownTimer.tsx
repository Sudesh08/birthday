import { useState, useEffect } from 'react';

const CountdownTimer = () => {
  const getTargetDate = () => {
    const today = new Date();
    const currentYear = today.getFullYear();
    let birthday = new Date(currentYear, 8, 4); // Month is 0-based → 8 = September

    // if today's date is past Sept 4, set it for next year
    if (today > birthday) {
      birthday = new Date(currentYear + 1, 8, 4);
    }

    return birthday;
  };

  const [targetDate] = useState<Date>(getTargetDate);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="text-center mb-8">
      {/* <h2 className="text-2xl font-bold mb-4 gradient-birthday bg-clip-text text-transparent">
        🎂 Time Until September 4th! 🎂
      </h2> */}
      <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div
            key={unit}
            className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
          >
            <div className="text-3xl font-bold text-white birthday-bounce">
              {value.toString().padStart(2, '0')}
            </div>
            <div className="text-sm text-white/70 capitalize">{unit}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;
