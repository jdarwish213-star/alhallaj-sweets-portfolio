import { useState } from "react";

export default function VisitStore() {
  const [formState, setFormState] = useState({
    name: "",
    address: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setFormState({ name: "", address: "", message: "" });
  };

  return (
    <section
      id="visit-store"
      aria-labelledby="visit-store-heading"
      className="relative z-20 isolate overflow-x-clip bg-gradient-to-b from-[#120b07] via-[#120b07] to-[#0e0805] px-3 pb-14 pt-10 sm:px-8 lg:pb-20 lg:pt-14"
    >
      <style>{`
        .alhallaj-cake-border-frame {
          position: relative;
          border-radius: 1.5rem 4.25rem 1.5rem 1.5rem;
          border: 2px solid rgba(212, 175, 55, 0.72);
          background:
            linear-gradient(155deg, rgba(58, 38, 22, 0.96) 0%, rgba(33, 20, 11, 0.98) 55%, rgba(18, 11, 7, 0.99) 100%);
          box-shadow:
            0 22px 45px rgba(0, 0, 0, 0.65),
            0 0 28px rgba(212, 175, 55, 0.14),
            inset 0 0 0 1px rgba(255, 232, 163, 0.18);
        }

        .alhallaj-cake-cream-divider {
          position: relative;
          border-bottom: 2px dashed rgba(243, 210, 122, 0.55);
          background: linear-gradient(
            90deg,
            rgba(243, 210, 122, 0.22) 0%,
            rgba(212, 175, 55, 0.14) 55%,
            rgba(182, 135, 36, 0.2) 100%
          );
        }

        .alhallaj-cake-body-layers {
          background-image: repeating-linear-gradient(
            to bottom,
            rgba(212, 175, 55, 0.06) 0px,
            rgba(212, 175, 55, 0.06) 14px,
            rgba(10, 6, 4, 0.24) 14px,
            rgba(10, 6, 4, 0.24) 28px
          );
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#120b07] to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
      />

      <div dir="ltr" className="relative mx-auto w-full max-w-6xl min-w-0">
        <div className="flex flex-col justify-between gap-4 pb-2 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-gradient sm:tracking-[0.3em]">
                Concierge & Location
              </p>
              <span className="h-px w-8 bg-gold/35 sm:w-10" />
            </div>

            <h2
              id="visit-store-heading"
              className="font-serif font-bold font-soft text-2xl leading-tight text-white sm:text-4xl"
            >
              A Sweet Note &{" "}
              <span className="italic text-gold-gradient">Our Location</span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-white/60 sm:text-sm">
            Leave a message for our team to assist you, and find where to visit
            Alhallaj Sweets.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="alhallaj-cake-border-frame overflow-hidden">
              <div className="alhallaj-cake-cream-divider px-6 py-4 sm:px-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-gold-gradient">
                      Alhallaj Slice Form
                    </span>
                    <h3 className="truncate font-serif font-bold text-lg text-white sm:text-xl">
                      Write to Assist You
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/65 bg-black/45 text-[#f3d27a]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-none stroke-current"
                      strokeWidth="2"
                    >
                      <path d="M4 15 14 6l6 5-8 8H4v-4Z" />
                      <path d="M4 15h8l8-4" />
                      <circle
                        cx="14.5"
                        cy="4.5"
                        r="1.5"
                        className="fill-current"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              <div className="alhallaj-cake-body-layers p-6 sm:p-7">
                {sent ? (
                  <div className="rounded-2xl border border-gold/45 bg-black/60 p-5 text-center">
                    <p className="font-serif font-bold text-sm text-gold-gradient">
                      Your Note Has Been Sent
                    </p>
                    <p className="mt-1 text-xs text-white/75">
                      Thank you. Our team at Alhallaj Sweets will assist you with
                      your request shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="bg-gold-gradient mt-4 rounded-full px-5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-black"
                    >
                      Write Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-gold-light/90">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        placeholder="Enter your name"
                        className="w-full rounded-xl border border-gold/35 bg-[#120b07]/90 px-3.5 py-2.5 text-xs text-white placeholder-white/35 outline-none transition focus:border-gold"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-gold-light/90">
                        Your Address
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.address}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            address: e.target.value,
                          })
                        }
                        placeholder="Your area or street address"
                        className="w-full rounded-xl border border-gold/35 bg-[#120b07]/90 px-3.5 py-2.5 text-xs text-white placeholder-white/35 outline-none transition focus:border-gold"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-gold-light/90">
                        Message to Assist You
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            message: e.target.value,
                          })
                        }
                        placeholder="Write a message to assist you with your order, tray, or inquiry..."
                        className="w-full rounded-xl border border-gold/35 bg-[#120b07]/90 px-3.5 py-2.5 text-xs text-white placeholder-white/35 outline-none transition focus:border-gold"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-gold-gradient mt-1 w-full rounded-full border-2 border-[#ffe9a8]/60 py-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-black shadow-lg shadow-black/45 transition hover:brightness-110"
                    >
                      Send Assistance Note
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-6 lg:col-span-6 lg:pl-4">
            <div className="border-l-2 border-gold/50 pl-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-gradient">
                Find Alhallaj Sweets
              </span>
              <h3 className="mt-1 font-serif font-bold font-soft text-xl text-white sm:text-2xl">
                Where Fresh Trays Meet Warm Hospitality
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/65 sm:text-sm">
                Visit us to explore fresh daily batches, gift boxes, and custom
                celebration trays.
              </p>
            </div>

            <div className="divide-y divide-gold/20 border-y border-gold/20">
              <div className="flex items-start gap-4 py-4">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-gradient-to-b from-[#2f1f12] to-[#140c07] text-[#f3d27a] shadow-md shadow-black/50"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 fill-none stroke-current"
                    strokeWidth="2"
                  >
                    <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-gradient">
                    Store Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Central Sweets Avenue, Alhallaj Flagship
                  </p>
                  <p className="text-xs text-white/55">
                    Easy access & convenient pickup point
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-gradient-to-b from-[#2f1f12] to-[#140c07] text-[#f3d27a] shadow-md shadow-black/50"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 fill-none stroke-current"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-gradient">
                    Daily Hours
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Every Day • 9:00 AM – 11:30 PM
                  </p>
                  <p className="text-xs text-white/55">
                    Freshly baked & prepared throughout the day
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-gradient-to-b from-[#2f1f12] to-[#140c07] text-[#f3d27a] shadow-md shadow-black/50"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 fill-none stroke-current"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-gradient">
                    Direct Line
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    +963 930 308 800
                  </p>
                  <p className="text-xs text-white/55">
                    Dedicated support for events & custom trays
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-white/70">
              <span className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-[#f3d27a]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 fill-none stroke-current"
                    strokeWidth="2.2"
                  >
                    <path d="M20 12v10H4V12" />
                    <path d="M2 7h20v5H2z" />
                    <path d="M12 22V7" />
                  </svg>
                </span>
                Gift Wrapping Available
              </span>

              <span className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-[#f3d27a]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 fill-none stroke-current"
                    strokeWidth="2.2"
                  >
                    <path d="m12 3 2.5 5 5.5.8-4 3.9.9 5.5L12 15.5 7.1 18.2l.9-5.5-4-3.9 5.5-.8L12 3Z" />
                  </svg>
                </span>
                Custom Occasion Trays
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}