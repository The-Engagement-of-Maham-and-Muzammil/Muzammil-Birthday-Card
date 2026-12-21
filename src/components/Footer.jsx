import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Made with <Heart size={15} fill="currentColor" /> for Muzammil
      </p>

      <small>
        A little birthday world made just for you.
      </small>

      <div className="footer-date">
        25 • 12 • 2026
      </div>
    </footer>
  );
}