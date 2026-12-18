import heroVideo from "../assets/video-baklava.mp4";
import sliceBaklava from "../assets/images/slice-baklava.png";

const BAKLAVA_LAYERS = [
  {
    id: "layer-1",
    number: "01",
    title: "Hand-Rolled Golden Phyllo",
    description:
      "Ultra-thin, flaky sheets brushed generously with pure Arabic ghee.",
    side: "right",
    top: "13%",
  },
  {
    id: "layer-2",
    number: "02",
    title: "100% Pure Aleppo Pistachios",
    description:
      "Authentic vibrant green pistachios—never mixed with artificial fillers.",
    side: "left",
    top: "31%",
  },
  {
    id: "layer-3",
    number: "03",
    title: "Artisanal Crisp Core",
    description:
      "Delicate middle pastry layers baked to golden perfection for a crisp bite.",
    side: "right",
    top: "50%",
  },
  {
    id: "layer-4",
    number: "04",
    title: "Roasted Premium Walnuts",
    description:
      "Hand-picked crunchy walnuts lightly infused with blossom syrup.",
    side: "left",
    top: "69%",
  },
  {
    id: "layer-5",
    number: "05",
    title: "Honey-Kissed Foundation",
    description:
      "Slow-baked caramelized base offering balanced, light sweetness.",
    side: "right",
    top: "87%",
  },
];

export default function WhyAlhallaj() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-alhallaj-title"
      className="relative isolate overflow-hidden px-4 py-12 sm:px-8 lg:py-16"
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

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[20%] top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
      />

      <div
        dir="ltr"
        className="relative mx-auto mb-8 max-w-3xl text-center lg:mb-10"
      >
        <div
          aria-hidden="true"
          className="mb-2.5 flex items-center justify-center gap-2.5"
        >
          <span className="h-px w-10 bg-gold/40" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px w-10 bg-gold/40" />
        </div>

        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-gradient">
          Why Alhallaj Sweets
        </p>

        <h2
          id="why-alhallaj-title"
          className="mt-2 font-serif font-bold font-soft text-2xl leading-tight text-white sm:text-4xl"
        >
          Crafted Layer by Layer,{" "}
          <span className="italic text-gold-gradient">Beyond Compare</span>
        </h2>

        <p className="mx-auto mt-2.5 max-w-lg text-xs font-light leading-relaxed text-white/60 sm:text-sm">
          Authentic Arabic ghee, pure nuts, and generations of Syrian pastry
          mastery in every single slice.
        </p>
      </div>

      <div
        dir="ltr"
        className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.85fr)] lg:gap-10 xl:gap-14"
      >
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem] border border-gold/30 bg-gradient-to-b from-[#2b1e13] to-[#130d08] shadow-xl shadow-black/40">
            <video
              src={heroVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Baklava preparation"
              onLoadedMetadata={(event) => {
                event.currentTarget.playbackRate = 0.75;
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#130d08]/95 via-transparent to-black/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[1.1rem] border border-gold/25"
            />

            <div className="absolute inset-x-0 bottom-0 px-6 pb-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-gradient">
                Alhallaj Heritage
              </p>

              <p className="mt-1.5 font-serif font-bold font-soft text-xl italic leading-snug text-white sm:text-2xl">
                Uncompromising Quality
                <br />
                In Every Bite
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center">
          <div className="relative hidden h-[560px] w-full max-w-[880px] items-center justify-center md:flex">
            <div className="relative z-10 flex w-[330px] items-center justify-center lg:w-[400px] xl:w-[430px]">
              <div className="pointer-events-none absolute inset-6 rounded-full bg-gold/15 blur-2xl" />
              <img
                src={sliceBaklava}
                alt="Exploded 3D layers of Alhallaj Baklava"
                className="alhallaj-float relative z-10 h-auto w-full object-contain drop-shadow-[0_20px_26px_rgba(0,0,0,0.7)]"
              />
            </div>

            {BAKLAVA_LAYERS.map((layer) => {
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
                    className={`h-4 w-8 shrink-0 text-[#c6a15b] lg:w-11 ${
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
                    className={`rounded-2xl border border-gold/30 bg-gradient-to-b from-[#2b1e13] to-[#130d08] px-3 py-2 shadow-xl shadow-black/40 transition-colors duration-500 hover:border-gold/70 ${
                      isRight ? "ml-1 text-left" : "mr-1 text-right"
                    }`}
                  >
                    <h3 className="font-serif font-bold font-soft text-xs text-gold-gradient lg:text-sm">
                      {layer.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-white/60 lg:text-[11px]">
                      {layer.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex w-full flex-col items-center md:hidden">
            <div className="relative w-full max-w-[330px]">
              <div className="pointer-events-none absolute inset-4 rounded-full bg-gold/15 blur-2xl" />
              <img
                src={sliceBaklava}
                alt="Exploded 3D layers of Alhallaj Baklava"
                className="alhallaj-float relative z-10 h-auto w-full object-contain drop-shadow-[0_16px_20px_rgba(0,0,0,0.65)]"
              />
            </div>

            <div className="mt-5 grid w-full grid-cols-1 gap-3">
              {BAKLAVA_LAYERS.map((layer) => (
                <div
                  key={layer.id}
                  className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-gradient-to-b from-[#2b1e13] to-[#130d08] p-3.5 shadow-lg shadow-black/40"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-serif text-[11px] font-bold text-gold-gradient">
                    {layer.number}
                  </span>
                  <div>
                    <h3 className="font-serif font-bold font-soft text-sm text-gold-gradient">
                      {layer.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-white/60">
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