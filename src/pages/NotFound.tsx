import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="min-h-[80svh] flex items-center bg-[#1a2418]">
      <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16 py-32">
        <div className="max-w-3xl mx-auto text-center">
          <p className="eyebrow text-[#a3623a] mb-8">404</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-tight text-[#f0ebe0]">
            This trail runs cold.{" "}
            <span className="italic text-[#f0ebe0]/65">
              Let's get you back to the farm.
            </span>
          </h1>
          <Link
            to="/"
            className="inline-flex mt-14 items-center gap-3 bg-[#a3623a] hover:bg-[#8f5230] text-[#f0ebe0] px-8 py-4 text-sm tracking-widest uppercase transition-colors"
          >
            Back Home
          </Link>
        </div>
      </div>
    </section>
  );
}
