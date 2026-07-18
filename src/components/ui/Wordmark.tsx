import { Link } from "react-router-dom";

type Props = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

export default function Wordmark({ size = "md", className = "" }: Props) {
  const height =
    size === "sm"
      ? "h-9 md:h-10"
      : size === "lg"
      ? "h-16 md:h-20"
      : "h-11 md:h-14";

  return (
    <Link
      to="/"
      aria-label="Downes Grounds — home"
      className={`inline-flex items-center ${className}`}
    >
      <img
        src="/downes-logo.png"
        alt="Downes Grounds — 100% Kona Coffee"
        className={`${height} w-auto`}
      />
    </Link>
  );
}
