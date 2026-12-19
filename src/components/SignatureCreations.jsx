import heroVideo from "../assets/video-baklava.mp4";
import sliceBaklava from "../assets/images/slice-baklava.png";
import { useLanguage } from "../language/LanguageContext";

const BAKLAVA_LAYER_LAYOUT = [
  { id: "layer-1", number: "01", side: "right", top: "13%" },
  { id: "layer-2", number: "02", side: "left", top: "31%" },
  { id: "layer-3", number: "03", side: "right", top: "50%" },
  { id: "layer-4", number: "04", side: "left", top: "69%" },
  { id: "layer-5", number: "05", side: "right", top: "87%" },
];

export default function WhyAlhallaj() {
  const { t, tr } = useLanguage();

  const baklavaLayers = BAKLAVA_LAYER_LAYOUT.map((item, idx) => ({
    ...item,
    title: t(tr.whyUs.layers[idx].title.en, tr.whyUs.layers[idx].title.ar),
    description: t(
      tr.whyUs.layers[idx].description.en,
      tr.whyUs.layers[idx].description.ar
    ),
  }));

  return (
    <section
      id="why-us"
      aria-labelledby="why-alhallaj-title"
      className="relative isolate overflow-hidden bg-white px-4 pb-12 pt-4 text-[#5c4614] sm:px-8 lg:pb-16 lg:pt-6"
    >
      <style>{`
        @keyframes alhallaj-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .alhallaj-float {
          animation: alhallaj-float 5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .alhallaj-float { animation: none; }
        }
      `}</style>

      {/* إضاءات ذهبية ناعمة من الزوايا والمنتصف */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-gold-light/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[20%] top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
      />

      <div className="relative mx-auto mb-8 max-w-3xl text-center lg:mb-10">
        <div
          aria-hidden="true"
          className="mb-2.5 flex items-center justify-center gap-2.5"
        >
          <span className="h-px w-10 bg-gold/50" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px w-10 bg-gold/50" />
        </div>

        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9b7826]">
          {t(tr.whyUs.eyebrow.en, tr.whyUs.eyebrow.ar)}
        </p>

        <h2
          id="why-alhallaj-title"
          className="mt-2 font-serif font-bold font-soft text-2xl leading-tight text-[#5c4614] sm:text-4xl"
        >
          {t(tr.whyUs.titlePrefix.en, tr.whyUs.titlePrefix.ar)}{" "}
          <span className="italic text-gold-gradient">
            {t(tr.whyUs.titleAccent.en, tr.whyUs.titleAccent.ar)}
          </span>
        </h2>

        <p className="mx-auto mt-2.5 max-w-lg text-xs font-normal leading-relaxed text-[#7a5c17]/85 sm:text-sm">
          {t(tr.whyUs.subtitle.en, tr.whyUs.subtitle.ar)}
        </p>
      </div>

      <div
        dir="ltr"
        className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.85fr)] lg:gap-10 xl:gap-14"
      >
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem] border border-gold/45 bg-white shadow-xl shadow-gold/15">
            <video
              src={heroVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={t(tr.whyUs.videoAria.en, tr.whyUs.videoAria.ar)}
              onLoadedMetadata={(event) => {
                event.currentTarget.playbackRate = 0.75;
              }}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center">
          <div className="relative hidden h-[560px] w-full max-w-[880px] items-center justify-center md:flex">
            <div className="relative z-10 flex w-[330px] items-center justify-center lg:w-[400px] xl:w-[430px]">
              <div className="pointer-events-none absolute inset-6 rounded-full bg-gold/20 blur-2xl" />
              <img
                src={sliceBaklava}
                alt={t(tr.whyUs.imgAlt.en, tr.whyUs.imgAlt.ar)}
                className="alhallaj-float relative z-10 h-auto w-full object-contain drop-shadow-[0_20px_26px_rgba(180,145,50,0.3)]"
              />
            </div>

            {baklavaLayers.map((layer) => {
              const isRight = layer.side === "right";
              return (
                <div
                  key={layer.id}
                  style={{ top: layer.top }}
                  className={`absolute z-20 flex w-[31%] -translate-y-1/2 items-center ${
                    isRight
                      ? "right-0 flex-row"
                      : "left-0 flex-row-reverse"
                  }`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 64 20"
                    className={`h-4 w-8 shrink-0 text-[#b89232] lg:w-11 ${
                      isRight ? "" : "rotate-180"
                    }`}
                    fill="none"
                  >
                    <line
                      x1="64"
                      y1="10"
                      x2="8"
                      y2="10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <polyline
                      points="15,4 7,10 15,16"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="61" cy="10" r="2.2" fill="currentColor" />
                  </svg>

                  <div
                    className={`rounded-2xl border border-gold/40 bg-gradient-to-b from-white via-[#fdfbf5] to-[#f6edd6] px-3 py-2 shadow-lg shadow-gold/10 transition-colors duration-500 hover:border-gold ${
                      isRight ? "ml-1 text-left" : "mr-1 text-right"
                    }`}
                  >
                    <h3 className="font-serif font-bold font-soft text-xs text-gold-gradient lg:text-sm">
                      {layer.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-[#7a5c17] lg:text-[11px]">
                      {layer.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex w-full flex-col items-center md:hidden">
            <div className="relative w-full max-w-[330px]">
              <div className="pointer-events-none absolute inset-4 rounded-full bg-gold/20 blur-2xl" />
              <img
                src={sliceBaklava}
                alt={t(tr.whyUs.imgAlt.en, tr.whyUs.imgAlt.ar)}
                className="alhallaj-float relative z-10 h-auto w-full object-contain drop-shadow-[0_16px_20px_rgba(180,145,50,0.28)]"
              />
            </div>

            <div className="mt-5 grid w-full grid-cols-1 gap-3">
              {baklavaLayers.map((layer) => (
                <div
                  key={layer.id}
                  className="flex items-start gap-3 rounded-2xl border border-gold/40 bg-gradient-to-b from-white via-[#fdfbf5] to-[#f6edd6] p-3.5 shadow-lg shadow-gold/10"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-gold/15 font-serif text-[11px] font-bold text-[#8a6a1f]">
                    {layer.number}
                  </span>
                  <div>
                    <h3 className="font-serif font-bold font-soft text-sm text-gold-gradient">
                      {layer.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#7a5c17]">
                      {layer.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}