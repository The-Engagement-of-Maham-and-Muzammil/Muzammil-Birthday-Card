import { Link } from "react-router-dom";
import PageBackground from "../components/PageBackground";
import { useState } from "react";
import { Gift, Heart, Sparkles } from "lucide-react";
import NextButton from "../components/NextButton";

export default function Surprise() {
  const [revealed, setRevealed] = useState(false);

  return (
    <PageBackground image="images/surprise.jfif">
    <section className="section page-section surprise-section">
      <p className="eyebrow">THE LAST LITTLE SURPRISE</p>

      <h1 className="section-title">
        Something <span>Special For You</span>
      </h1>

      <p className="section-description">
        You have reached the final surprise.
        Are you ready?
      </p>

      <div className="gift-container">
        {!revealed ? (
          <>
            <Gift className="gift-icon" size={90} />

            <h2>A Little Gift For You</h2>

            <p>
              This gift comes straight from my heart.
            </p>

            <button
              className="gold-button"
              onClick={() => setRevealed(true)}
            >
              Reveal Your Surprise 🎁
            </button>
          </>
        ) : (
          <div className="revealed-message">
            <Sparkles size={40} />

            <h2>Happy Birthday, Muzammil! ❤️</h2>

            <Heart
              fill="currentColor"
              size={45}
            />

            <p>
              If I could give you one thing in life,
              I would give you the ability to see yourself
              through my eyes.
            </p>

            <p>
              Then you would understand how precious,
              wonderful and special you truly are.
            </p>

            <p>
              I hope this new chapter of your life
              brings you endless happiness, success,
              laughter and love.
            </p>

            <h3>Forever a special part of my heart. 💛</h3>

            <p>With love, always.</p>
          </div>
        )}
      </div>

      <div className="final-note">
        ✨ THE END OF THIS SURPRISE, BUT NOT OF THE MEMORIES ✨
      </div>

<NextButton
  to="/fireworks"
  text="Celebrate With Fireworks 🎆"
/>
    </section>
    </PageBackground>
  );
}
