
import { useState } from "react";
import PageBackground from "../components/PageBackground";
import {
  Flame,
  Sparkles,
  Heart
} from "lucide-react";
import NextButton from "../components/NextButton";

export default function Cake() {
  const [blown, setBlown] = useState(false);
  const [cut, setCut] = useState(false);

  return (
    <PageBackground image="images/cake.jfif">
      <section className="section page-section">

        <Sparkles className="page-sparkle" />

        <p className="eyebrow">
          YOUR SPECIAL CELEBRATION
        </p>

        <h1 className="section-title">
          A Cake Made <span>With Love</span>
        </h1>

        <p className="section-description">
          Every birthday deserves a beautiful cake.
          This one is especially for you!
        </p>

        {/* BIRTHDAY CAKE */}

        <div
          className={`cake-container ${
            cut ? "cake-cut" : ""
          }`}
        >
          <div className="cake-glow"></div>

          {/* CANDLES */}

          <div className="candles">
            {[1, 2, 3].map((number) => (
              <div className="candle" key={number}>
                <div className="wick"></div>

                {!blown && (
                  <Flame
                    className="flame"
                    fill="#FFD166"
                  />
                )}
              </div>
            ))}
          </div>

          {/* CAKE */}

          <div className="cake-top"></div>

          <div className="cake-body">
            <span>♥</span>
            <span>♥</span>
            <span>♥</span>
          </div>

          <div className="cake-plate"></div>

          {/* CUTTING KNIFE */}

          {cut && (
            <div className="cut-knife">
              🔪
            </div>
          )}

          {/* CAKE SLICE */}

          {cut && (
            <div className="cake-slice">
              🍰
            </div>
          )}

        </div>

        {/* BLOW CANDLES */}

        {!blown && (
          <button
            className="gold-button"
            onClick={() => setBlown(true)}
          >
            Blow Out Your Candles ✨
          </button>
        )}

        {/* MAKE A WISH */}

        {blown && !cut && (
          <div className="cake-wish">
            <Sparkles color="#D6B45B" />

            <h3>
              Make a Beautiful Wish, Muzammil!
            </h3>

            <p>
              May all your dreams come true. ❤️
            </p>

            <button
              className="gold-button"
              onClick={() => setCut(true)}
            >
              🔪 Cut Your Birthday Cake 🎂
            </button>
          </div>
        )}

        {/* AFTER CAKE CUTTING */}

        {cut && (
          <div className="cake-wish celebration-message">

            <Heart
              color="#ff4f81"
              fill="#ff4f81"
            />

            <h3>
              Happy Birthday Muzammil! 🎂
            </h3>

            <p>
              Yay! We cut your birthday cake! 🥳
            </p>

            <p>
              A sweet cake for the sweetest person.
              May your life always be filled with
              happiness, love and beautiful memories. ❤️
            </p>

            <Sparkles color="#D6B45B" />

          </div>
        )}

        {/* NEXT PAGE */}

        <NextButton
          to="/letter"
          text="Read Your Love Letter"
        />

      </section>
    </PageBackground>
  );
}
