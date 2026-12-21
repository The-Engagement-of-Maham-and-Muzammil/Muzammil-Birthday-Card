import { Link } from "react-router-dom";
import PageBackground from "../components/PageBackground";
import { useState } from "react";
import { Heart, Mail, Sparkles } from "lucide-react";
import NextButton from "../components/NextButton";

export default function Letter() {
  const [opened, setOpened] = useState(false);

  return (
    <PageBackground image="images/loveletter.jfif">
    <section className="section page-section">
      <p className="eyebrow">A MESSAGE FROM MY HEART</p>

      <h1 className="section-title">
        A Little <span>Love Letter</span>
      </h1>

      <p className="section-description">
        There are some things words cannot explain,
        but I still want to try.
      </p>

      {!opened ? (
        <div
          className="envelope"
          onClick={() => setOpened(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              setOpened(true);
            }
          }}
        >
          <div className="envelope-icon">
            <Mail size={55} />
            <Heart size={22} fill="currentColor" />
          </div>

          <h2>For My Dear Muzammil</h2>

          <p>Someone has written something for you...</p>

          <span>Tap to open your letter 💌</span>
        </div>
      ) : (
        <article className="letter-card">
          <Sparkles className="letter-sparkle" />

          <Heart
            className="letter-heart"
            fill="currentColor"
          />

          <h2>My Dearest Muzammil,</h2>

          <p>Happy Birthday, my love! ❤️</p>

          <p>
            I wish you a lifetime filled with happiness,
            success, peace and beautiful moments.
            You deserve every wonderful thing in this world.
          </p>

          <p>
            Thank you for being such a special part of my life.
            Your smile makes my days brighter, and your
            presence makes everything feel more beautiful.
          </p>

          <p>
            May all your dreams come true. May you always
            have reasons to smile, and may life bring you
            countless blessings.
          </p>

          <p>
            Never forget how special you are.
            Today and always, I wish the very best for you.
          </p>

          <h2>With all my love, ❤️</h2>

         <p> 
          میرے پیارے مزمّل❤️

آج کا دن میرے لیے بہت خاص ہے، کیونکہ آج اُس خوبصورت انسان کی سالگرہ ہے جس کی موجودگی زندگی کو مزید حسین بنا دیتی ہے۔

اللہ کرے تمہاری زندگی خوشیوں، محبتوں اور کامیابیوں سے بھری رہے۔ تمہاری ہر دعا قبول ہو، ہر خواب پورا ہو اور تمہارے چہرے کی مسکراہٹ ہمیشہ قائم رہے۔

میں دعا کرتی ہوں کہ تمہیں زندگی میں کبھی کسی چیز کی کمی محسوس نہ ہو۔ تم جہاں بھی رہو، ہمیشہ خوش رہو، کامیاب رہو اور تمہارے حصے میں صرف محبت، سکون اور خوشیاں آئیں۔

شاید الفاظ کبھی بھی یہ بیان نہ کر سکیں کہ تم میرے لیے کتنے خاص ہو، لیکن آج کے دن بس اتنا کہنا چاہتی ہوں کہ تمہاری خوشی میرے لیے بہت معنی رکھتی ہے۔

سالگرہ بہت بہت مبارک ہو! 🎂❤️

اللہ تمہیں لمبی عمر، صحت، عزت اور بے شمار خوشیاں عطا فرمائے۔ آمین!
</p>
<h2> From Maham 💖 </h2>
        </article>
      )}

      <NextButton
        to="/gallery"
        text="Explore Our Memories"
      />
    </section>
    </PageBackground>
  );
}
