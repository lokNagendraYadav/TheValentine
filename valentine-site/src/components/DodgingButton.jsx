import { useEffect, useRef, useState } from "react";

export default function DodgingButton() {
  const btnRef = useRef(null);
  const returnTimer = useRef(null);

  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const MIN_DISTANCE = 150;
  const RETURN_DELAY = 1000; // 1 second

  useEffect(() => {
    const handleMouseMove = (e) => {
      const btn = btnRef.current.getBoundingClientRect();

      const btnX = btn.left + btn.width / 2;
      const btnY = btn.top + btn.height / 2;

      const dx = btnX - e.clientX;
      const dy = btnY - e.clientY;

      const distance = Math.sqrt(dx * dx + dy * dy);

      /* ---------- CURSOR IS NEAR ---------- */
      if (distance < MIN_DISTANCE) {
        // cancel any pending return
        if (returnTimer.current) {
          clearTimeout(returnTimer.current);
          returnTimer.current = null;
        }

        const angle = Math.atan2(dy, dx);
        setOffset({
          x: Math.cos(angle) * MIN_DISTANCE,
          y: Math.sin(angle) * MIN_DISTANCE
        });
      }

      /* ---------- CURSOR IS FAR ---------- */
      else {
        // start return timer ONLY once
        if (!returnTimer.current) {
          returnTimer.current = setTimeout(() => {
            setOffset({ x: 0, y: 0 });
            returnTimer.current = null;
          }, RETURN_DELAY);
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (returnTimer.current) clearTimeout(returnTimer.current);
    };
  }, []);

  return (
    <button
      ref={btnRef}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: "transform 0.35s ease-out", // smooth & calm
        padding: "12px 24px",
        borderRadius: "10px",
        border: "none",
        background: "#ccc",
        cursor: "not-allowed"
      }}
    >
      No 😢
    </button>
  );
}
