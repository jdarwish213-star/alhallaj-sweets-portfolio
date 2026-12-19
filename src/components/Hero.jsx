import heroVideo from "../assets/video-hero2.mp4";
import { useLanguage } from "../language/LanguageContext";

export default function Hero() {
  const { t, tr } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-white"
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

      {/* طبقة بيضاء خفيفة جدًا، وتدرج سفلي ناعم فقط للانتقال إلى الأبيض */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/75 via-transparent to-transparent" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-16 bg-gradient-to-b from-transparent to-white"
      />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-16 pt-32 text-center sm:px-8 sm:pt-40">
        <h1
          className="animate-fade-up font-serif font-bold font-soft text-[2.6rem] leading-[1.08] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)] sm:text-6xl md:text-7xl xl:text-8xl"
          style={{ animationDelay: "0.2s" }}
        >
          {t(tr.hero.titleLine1.en, tr.hero.titleLine1.ar)}
          <br />
          <span className="italic text-gold-gradient drop-shadow-[0_2px_10px_rgba(255,255,255,0.75)]">
            {t(tr.hero.titleAccent.en, tr.hero.titleAccent.ar)}
          </span>
        </h1>

        <div
          className="animate-fade-up mt-6 flex items-center gap-3 sm:mt-8"
          style={{ animationDelay: "0.4s" }}
        >
          <span className="h-px w-12 bg-white/90 drop-shadow sm:w-20" />
          <span className="h-2 w-2 rotate-45 bg-gold shadow-[0_0_10px_rgba(255,255,255,0.85)]" />
          <span className="h-px w-12 bg-white/90 drop-shadow sm:w-20" />
        </div>

        <div
          className="animate-fade-up mt-9 flex w-full max-w-sm flex-col gap-3 sm:mt-11 sm:w-auto sm:max-w-none sm:flex-row sm:gap-5"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="#categories"
            className="bg-gold-gradient rounded-full px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-black/20 transition-all duration-300 hover:brightness-110 sm:px-11"
          >
            {t(tr.hero.exploreCta.en, tr.hero.exploreCta.ar)}
          </a>
          <a
            href="#visit"
            className="rounded-full border border-gold/80 bg-white/90 px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-amber-800 shadow-md shadow-black/15 backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-gold sm:px-11"
          >
            {t(tr.hero.visitCta.en, tr.hero.visitCta.ar)}
          </a>
        </div>
      </div>
    </section>
  );
}