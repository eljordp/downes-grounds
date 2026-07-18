import { Link } from "react-router-dom";

type Props = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

export default function Wordmark({ size = "md", className = "" }: Props) {
  const textSize =
    size === "sm"
      ? "text-lg md:text-xl"
      : size === "lg"
      ? "text-3xl md:text-4xl"
      : "text-xl md:text-2xl";

  const markSize = size === "sm" ? 18 : size === "lg" ? 32 : 22;

  return (
    <Link
      to="/"
      aria-label="Downes Grounds — home"
      className={`inline-flex items-center gap-3 font-display text-[#f0ebe0] leading-none tracking-tight ${textSize} ${className}`}
    >
      {/* Coffee cherry / Big Island mark */}
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        {/* Big Island silhouette-ish curve */}
        <path
          d="M4 20c1-6 5-9 10-9 3 0 5 1 7 3s4 3 6 2c1 6-3 12-11 12S3 26 4 20z"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.55"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Coffee cherry cluster */}
        <circle cx="12" cy="16" r="3.2" fill="#a3623a" />
        <circle cx="17.5" cy="14" r="3.2" fill="#a3623a" opacity="0.85" />
        {/* Leaf */}
        <path
          d="M15 11c1-3 3-4 5-4-.5 2-2 4-5 4z"
          fill="#6b7f57"
        />
      </svg>
      <span>
        <span className="italic font-medium">Downes</span>{" "}
        <span className="font-normal">Grounds</span>
      </span>
    </Link>
  );
}
