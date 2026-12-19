import { useRef } from "react";
import ourstoryVideo from "../assets/ourstory.mp4";
import { useLanguage } from "../language/LanguageContext";

const TRIM_END_SECONDS = 6.5;

export default function OurStory() {
  const { t, tr } = useLanguage();
  const videoRef = useRef(null);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }

    const cutoffTime = Math.max(0, video.duration - TRIM_END_SECONDS);
    if (video.currentTime >= cutoffTime) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
  };

  return (
    <section
      id="story"
      aria-labelledby="our-story-heading"
      className="relative z-10 isolate overflow-hidden bg-gradient-to-b from-[#f6e5b5] via-[#eed48c] to-[#e4c36d] text-[#4d380c] lg:h-[70vh]"
    >
      <style>{`
        .alhallaj-story-video-fade {
          -webkit-mask-image:
            radial-gradient(ellipse 84% 84% at 50% 50%, #000 56%, rgba(0, 0, 0, 0.65) 78%, transparent 100%);
          mask-image:
            radial-gradient(ellipse 84% 84% at 50% 50%, #000 56%, rgba(0, 0, 0, 0.65) 78%, transparent 100%);
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-[#f6e5b5] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-[#e4c36d] to-transparent"
      />

      <div
        dir="ltr"
        className="flex h-full w-full flex-col items-stretch lg:flex-row"
      >
        <div className="min-w-0 flex-1">
          <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-none border-y border-white/60 bg-gradient-to-br from-white/85 via-[#fff9e6]/80 to-[#f5e1a8]/80 px-6 py-5 shadow-xl shadow-[#9e7b24]/15 backdrop-blur-sm sm:px-8 lg:py-6 lg:pl-12 lg:pr-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/40 blur-2xl"
            />

            <div className="relative">
              <div className="mb-2 flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#8a6a1f]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#7a5c17] sm:text-xs">
                  {t(tr.story.eyebrow.en, tr.story.eyebrow.ar)}
                </p>
                <span className="h-px w-8 bg-[#8a6a1f]/40" />
              </div>

              <h2
                id="our-story-heading"
                className="font-serif text-2xl font-bold font-soft leading-tight text-[#4d380c] sm:text-3xl lg:text-4xl"
              >
                {t(tr.story.headingPrefix.en, tr.story.headingPrefix.ar)}{" "}
                <span className="italic text-[#7a5c17]">
                  {t(tr.story.headingAccent.en, tr.story.headingAccent.ar)}
                </span>{" "}
                {t(tr.story.headingSuffix.en, tr.story.headingSuffix.ar)}
              </h2>

              <p className="mt-2.5 line-clamp-4 text-xs leading-relaxed text-[#5c4614] sm:text-sm">
                {t(tr.story.body.en, tr.story.body.ar)}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#8a6a1f]/20 pt-3.5">
                <a
                  href="#visit-store"
                  className="bg-gold-gradient inline-flex items-center justify-center rounded-full px-6 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-md shadow-[#8a6a1f]/20 transition-all duration-300 hover:brightness-105"
                >
                  {t(tr.story.cta.en, tr.story.cta.ar)}
                </a>

                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#7a5c17]">
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#8a6a1f]" />
                  {t(tr.story.location.en, tr.story.location.ar)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex h-56 w-full shrink-0 items-center justify-center overflow-hidden sm:h-64 lg:h-full lg:w-auto lg:justify-end">
          <video
            ref={videoRef}
            src={ourstoryVideo}
            onTimeUpdate={handleTimeUpdate}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="alhallaj-story-video-fade block h-full w-full object-cover lg:h-full lg:w-auto lg:max-w-none lg:object-contain lg:object-right"
          />
        </div>
      </div>
    </section>
  );
}