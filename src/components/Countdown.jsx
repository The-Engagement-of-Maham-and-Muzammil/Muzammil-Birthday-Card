import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageBackground from "../components/PageBackground";

const birthday = new Date(2026, 11, 25, 0, 0, 0);

function calculateTime() {
  const difference = birthday.getTime() - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };
  }

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  };
}

export default function Countdown() {
  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Minutes", time.minutes],
    ["Seconds", time.seconds]
  ];

  return (
    <PageBackground image="images/countdown.jfif">
    <div className="countdown-wrapper">
      <p className="eyebrow">THE SPECIAL DAY IS HERE</p>

      <h2 className="section-title">
        Counting Down <span>To You</span>
      </h2>

      <div className="countdown-grid">
        {units.map(([label, value]) => (
          <div className="countdown-card" key={label}>
            <strong>
              {String(value).padStart(2, "0")}
            </strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      {time.days === 0 &&
        time.hours === 0 &&
        time.minutes === 0 &&
        time.seconds === 0 && (
          <h3 className="wish-message">
            Happy Birthday, Muzammil! ❤️
          </h3>
        )}
    </div>
    </PageBackground>
  );
}