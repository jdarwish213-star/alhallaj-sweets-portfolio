import { useRef } from "react";
import ourstoryVideo from "../assets/ourstory.mp4";

const TRIM_END_SECONDS = 6.5;

export default function OurStory() {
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
      className="relative z-10 isolate overflow-hidden bg-[#120b07] text-white lg:h-[70vh]"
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
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-[#120b07] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-[#120b07] to-transparent"
      />

      <div
        dir="ltr"
        className="flex h-full w-full flex-col items-stretch lg:flex-row"
      >
        <div className="min-w-0 flex-1">
          <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-none border-y border-gold/35 bg-gradient-to-br from-[#352214] via-[#21140b] to-[#120b07] px-6 py-5 shadow-2xl shadow-black/60 sm:px-8 lg:py-6 lg:pl-12 lg:pr-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold/15 blur-2xl"
            />

            <div className="relative">
              <div className="mb-2 flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-gradient sm:text-xs">
                  Our Story of Success
                </p>
                <span className="h-px w-8 bg-gold/35" />
              </div>

              <h2
                id="our-story-heading"
                className="font-serif text-2xl font-bold font-soft leading-tight text-white sm:text-3xl lg:text-4xl"
              >
                Crafting{" "}
                <span className="italic text-gold-gradient">Sweetness</span>{" "}
                Together
              </h2>

              <p className="mt-2.5 line-clamp-4 text-xs leading-relaxed text-white/75 sm:text-sm">
                Through the shared dedication and teamwork of everyone here, we
                craft delicious sweets that win people&apos;s hearts and
                deliver an unforgettable taste—this is our story of success.
                Every piece is made to turn moments with loved ones into lasting
                memories.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-gold/20 pt-3.5">
                <a
                  href="#visit-store"
                  className="bg-gold-gradient inline-flex items-center justify-center rounded-full px-6 py-2 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-md shadow-black/45 transition-all duration-300 hover:brightness-110"
                >
                  Visit Our Store
                </a>

                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-gold-light/80">
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                  Sweida · Syria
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