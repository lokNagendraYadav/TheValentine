import { useEffect, useMemo, useState } from "react";
import "./Hearts.css";

export default function Hearts({ paused }) {
  const hearts = useMemo(() => {
    return Array.from({ length: 30 }).map(() => ({
      left: `${Math.random() * 100}%`,
      duration: `${5 + Math.random() * 5}s`,
      size: `${12 + Math.random() * 20}px`
    }));
  }, []);

  return (
    <div className="hearts-container">
      {hearts.map((heart, i) => (
        <HeartItem
          key={i}
          paused={paused}
          style={{
            left: heart.left,
            animationDuration: heart.duration,
            fontSize: heart.size
          }}
        />
      ))}
    </div>
  );
}

/* Single heart logic */
function HeartItem({ paused, style }) {
  const [emoji, setEmoji] = useState("❤️");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // fade out first
    setVisible(false);

    const timer = setTimeout(() => {
      setEmoji(paused ? "🙂" : "❤️");
      setVisible(true);
    }, 180); // matches CSS transition

    return () => clearTimeout(timer);
  }, [paused]);

  return (
    <span
      className={`heart ${paused ? "paused" : ""}`}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transition: "opacity 0.4s ease"
      }}
    >
      {emoji}
    </span>
  );
}
