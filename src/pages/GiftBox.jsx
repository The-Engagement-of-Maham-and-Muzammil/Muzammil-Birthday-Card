import { Link } from "react-router-dom";
import PageBackground from "../components/PageBackground";
import { useState } from "react";
import { Gift, Heart, Sparkles } from "lucide-react";
import NextButton from "../components/NextButton";

export default function GiftBox() {
  const [opened, setOpened] = useState(false);

  return (
<PageBackground image="images/giftbox.jfif">
    <section className="section gift-page">
      <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p>

      <h1 className="section-title">
        Your Special <span>Gift 🎁</span>
      </h1>

      <p className="section-description">
        I have something waiting just for you, Muzammil.
      </p>

      {!opened ? (
        <div className="gift-box-area">
          <div className="gift-glow"></div>

          <Gift
            className="big-gift"
            size={130}
            strokeWidth={1}
          />

          <p className="gift-hint">
            A gift filled with love ❤️
          </p>

          <button
            className="gold-button"
            onClick={() => setOpened(true)}
          >
            Open Your Gift ✨
          </button>
        </div>
      ) : (
        <div className="gift-reveal">
          <Sparkles size={45} />

          <h2>Surprise, My Darling!</h2>

          <div className="revealed-heart">
            <Heart fill="currentColor" size={65} />
          </div>

          <h3>My Greatest Gift Is You ❤️</h3>

          <p>
            I wish I could wrap up all the happiness
            in this world and give it to you.
          </p>

          <p>
            You deserve endless smiles, beautiful
            memories and all the love in the universe.
          </p>

          <p className="gift-signature">
            Always yours, with love. 💛
          </p>

          <p className="gift-signature">
            Maham  <Heart fill="currentColor" size={18} />  Muzammil 🥰 </p>
        </div>
      )}

      <NextButton
        to="/surprise"
        text="Continue to Final Surprise"
      />
    </section>
     </PageBackground>
  );
}
