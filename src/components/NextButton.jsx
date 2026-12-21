
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function NextButton({ to, text }) {
  const navigate = useNavigate();

  return (
    <button
      className="gold-button next-button"
      onClick={() => navigate(to)}
    >
      {text}
      <ArrowRight size={17} />
    </button>
  );
}
