import { useEffect, useRef, useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import PageBackground from "../components/PageBackground";
import NextButton from "../components/NextButton";

export default function Fireworks() {
  const canvasRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationId;
    let particles = [];
    let lastBurst = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const colors = ["#FFD700", "#F5DFA5", "#FFFFFF", "#D6B45B"];

    function createFirework() {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height * 0.55 + 30;
      const color = colors[Math.floor(Math.random() * colors.length)];

      for (let i = 0; i < 65; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          radius: Math.random() * 2 + 1,
          color
        });
      }
    }

    function animate(time) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (time - lastBurst > 700) {
        createFirework();
        lastBurst = time;
      }

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.alpha -= 0.009;

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      particles = particles.filter(p => p.alpha > 0);

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(animate);
    }

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [started]);

  return (
    <PageBackground image="images/firework.jfif">
    <section className="fireworks-page">
      <canvas ref={canvasRef} className="fireworks-canvas" />

      {!started ? (
        <div className="fireworks-content">
          <Sparkles size={50} />

          <p className="eyebrow">THE GRAND CELEBRATION</p>

          <h1>
            This Moment Is
            <br />
            <span>All Yours, Muzammil</span>
          </h1>

          <p>Are you ready for your magical birthday celebration?</p>

          <button
            className="gold-button"
            onClick={() => setStarted(true)}
          >
            Launch Fireworks 🎆
          </button>
        </div>
      ) : (
        <div className="fireworks-content celebration">
          <Sparkles size={45} />

          <p className="eyebrow">25 • 12 • 2026</p>

          <h1>
            HAPPY BIRTHDAY
            <br />
            <span>MUZAMMIL ❤️</span>
          </h1>

          <Heart fill="currentColor" size={35} />

          <p>
            May your life shine brighter than
            every star in this universe.
          </p>

          <h2>Forever special. Forever loved.</h2>

          <p className="fireworks-signature">
            Made with endless love, just for you.
          </p>

<NextButton
  to="/"
  text="Celebrate Again ✨"
/>
  
        </div>
      )}
    </section>
    </PageBackground>
  );
}