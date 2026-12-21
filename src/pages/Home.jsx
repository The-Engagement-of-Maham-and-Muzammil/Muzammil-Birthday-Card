import { Link } from "react-router-dom";
import PageBackground from "../components/PageBackground";
import { Heart, Sparkles } from "lucide-react";
import Countdown from "../components/Countdown";
import NextButton from "../components/NextButton";

export default function Home() {
  return (
    <>
      <section className="hero">
      <PageBackground image="images/welcome.jfif">  
        <div className="hero-glow"></div>

        <div className="hero-content">
          <Sparkles className="hero-sparkle" />

          <p className="eyebrow">
            A SPECIAL DAY FOR SOMEONE SPECIAL
          </p>

          <h1>
            Happy Birthday
            <br />
            <span>Muzammil</span>
          </h1>

          <Heart
            className="hero-heart"
            fill="currentColor"
          />

          <p className="hero-description">
            Today is all about celebrating you.
            I created this little world with love,
            just to make your day more beautiful.
          </p>

          <NextButton
            to="/cake"
            text="Let's Begin"
          />

          <p className="hero-bottom">
            MADE WITH LOVE JUST FOR YOU
          </p>
        </div>

        <div className="scroll-indicator">
          A LITTLE SURPRISE AWAITS ↓
        </div>
      </PageBackground>  
      </section>

      <section className="section">
        <Countdown />
      </section>
    </>
  );
}