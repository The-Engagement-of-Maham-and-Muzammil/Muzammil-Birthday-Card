
import { Link } from "react-router-dom";
import PageBackground from "../components/PageBackground";
import { useState } from "react";
import { X, Heart } from "lucide-react";
import NextButton from "../components/NextButton";

const photos = [
  {
    src: `${import.meta.env.BASE_URL}photos/1.png`,
    caption: "A Beautiful Memory"
  },
  {
    src: `${import.meta.env.BASE_URL}photos/2.jpg`,
    caption: "My Favorite Moment"
  },
  {
    src: `${import.meta.env.BASE_URL}photos/3.jpg`,
    caption: "Forever Special"
  },
  {
    src: `${import.meta.env.BASE_URL}photos/4.jpg`,
    caption: "A Moment to Remember"
  }
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <PageBackground image="images/memory.jfif">
      <section className="section page-section">
        <p className="eyebrow">LITTLE MOMENTS, BIG MEMORIES</p>

        <h1 className="section-title">
          Our <span>Beautiful Memories</span>
        </h1>

        <p className="section-description">
          Every picture tells a story.
          Here are some moments worth keeping forever.
        </p>

        <div className="gallery-grid">
          {photos.map((photo) => (
            <div
              className="gallery-item"
              key={photo.src}
              onClick={() => setSelected(photo)}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
              />

              <div className="gallery-overlay">
                <Heart size={17} fill="currentColor" />
                <span>{photo.caption}</span>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div
            className="lightbox"
            onClick={() => setSelected(null)}
          >
            <button
              className="close-lightbox"
              onClick={() => setSelected(null)}
              aria-label="Close photo"
            >
              <X />
            </button>

            <img
              src={selected.src}
              alt={selected.caption}
              onClick={(e) => e.stopPropagation()}
            />

            <p>{selected.caption}</p>
          </div>
        )}

        <NextButton to="/gift" text="Open Your Gift 🎁" />
      </section>
    </PageBackground>
  );
}
