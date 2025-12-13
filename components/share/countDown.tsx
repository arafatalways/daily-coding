"use client";

import { useEffect, useState } from "react";

type CountDownProps = {
  targetDate: Date | number;
  variation: "rounded" | "circle";
};

const CountDown = ({ targetDate, variation }: CountDownProps) => {
  const [count, setCount] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const pad2 = (n: number) => String(n).padStart(2, "0");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      let diff = target - now;

      if (diff < 0) diff = 0;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setCount({
        days: pad2(days),
        hours: pad2(hours),
        minutes: pad2(minutes),
        seconds: pad2(seconds),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="bg-primary rounded-2xl px-3 py-1 text-sm text-white">
      {variation === "rounded" ? (
        <div>
          <span>
            {count.days} <span className="text-xs mr-2">Days</span>
          </span>
          <span>
            {count.hours} <span className="text-xs mr-2">Hrs</span>
          </span>
          <span>
            {count.minutes} <span className="text-xs mr-2">Min</span>
          </span>
          <span>
            {count.seconds}
            <span className="text-xs ml-1">Sec</span>
          </span>
        </div>
      ) : (
        <div>
          {count.days}Days {count.hours}Hrs {count.minutes}Min {count.seconds}
          Sec
        </div>
      )}
    </div>
  );
};

export default CountDown;
