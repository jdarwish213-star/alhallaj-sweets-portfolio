import heroVideo from "../assets/video-hero2.mp4";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#120b07]"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120b07] via-black/15 to-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-32 bg-gradient-to-b from-transparent via-[#120b07]/75 to-[#120b07]"
      />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-16 pt-32 text-center sm:px-8 sm:pt-40">
        <h1
          className="animate-fade-up font-serif font-bold font-soft text-[2.6rem] leading-[1.08] text-white sm:text-6xl md:text-7xl xl:text-8xl"
          style={{ animationDelay: "0.2s" }}
        >
          The Art of
          <br />
          <span className="italic text-gold-gradient">Sweet Moments</span>
        </h1>

        <div
          className="animate-fade-up mt-6 flex items-center gap-3 sm:mt-8"
          style={{ animationDelay: "0.4s" }}
        >
          <span className="h-px w-12 bg-gold/60 sm:w-20" />
          <span className="h-2 w-2 rotate-45 bg-gold" />
          <span className="h-px w-12 bg-gold/60 sm:w-20" />
        </div>

        <div
          className="animate-fade-up mt-9 flex w-full max-w-sm flex-col gap-3 sm:mt-11 sm:w-auto sm:max-w-none sm:flex-row sm:gap-5"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="#categories"
            className="bg-gold-gradient rounded-full px-9 py-3.5 text-xs font-medium uppercase tracking-[0.25em] text-black transition-all duration-300 hover:brightness-110 sm:px-11"
          >
            Explore Collection
          </a>
          <a
            href="#visit"
            className="rounded-full border border-white/60 px-9 py-3.5 text-xs uppercase tracking-[0.25em] text-white transition-all duration-300 hover:border-gold hover:text-gold sm:px-11"
          >
            Visit Our Store
          </a>
        </div>
      </div>
    </section>
  );
}