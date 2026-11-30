import { PLAY_STORE_URL } from "@/lib/app-links";
import { APP_PREVIEW_SRC } from "@/lib/constants";

function GooglePlayMark() {
  return (
    <svg viewBox="0 0 28 31" className="h-8 w-7 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M.6 1.2C.2 1.6 0 2.3 0 3.2v24.6c0 .9.2 1.6.7 2l.1.1 13.8-13.8v-.3L.7 1.1.6 1.2z"
      />
      <path
        fill="#34A853"
        d="M19.6 20.3l-5-5v-.3l5-5 .1.1 5.9 3.4c1.7 1 1.7 2.5 0 3.5l-5.9 3.3z"
      />
      <path
        fill="#FBBC04"
        d="M19.7 20.2 14.5 15 .7 28.8c.6.6 1.5.6 2.6.1l16.4-8.7"
      />
      <path
        fill="#EA4335"
        d="M19.7 9.8 3.3.9C2.2.3 1.2.4.7 1l13.8 13.8 5.2-5z"
      />
    </svg>
  );
}

export default function Open() {
  return (
    <section className="flex h-full min-h-[calc(100dvh-3.5rem)] w-full min-w-0 items-center justify-center px-4 py-8 lg:min-h-0">
      <div className="grid w-full min-w-0 max-w-3xl justify-items-center gap-8 rounded-3xl border border-[var(--yoco-border-subtle)] bg-white px-6 py-8 shadow-lg sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center sm:justify-items-stretch sm:gap-10 sm:px-10 sm:py-10">
        <div className="w-[200px] sm:w-[220px]">
          <img
            src={APP_PREVIEW_SRC}
            alt="Yoco Stays home screen"
            className="block h-auto w-full rounded-[1.75rem] shadow-xl"
          />
        </div>

        <div className="flex w-full min-w-0 flex-col items-center text-center sm:items-start sm:text-left">
          <p className="text-xs font-semibold tracking-[0.18em] text-[var(--yoco-primary)] uppercase">
            Yoco Stays
          </p>
          <h1 className="mt-2 text-2xl font-bold text-[var(--yoco-text)] sm:text-3xl">
            Download the app
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--yoco-text-muted)]">
            Install Yoco Stays from Google Play to view leave requests, notices,
            and stay updates on your phone.
          </p>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#111111] px-4 py-2.5 text-white shadow-md transition-transform hover:scale-[1.02] active:scale-95"
          >
            <GooglePlayMark />
            <span className="flex flex-col items-start leading-none">
              <span className="text-[10px] font-medium tracking-[0.08em]">
                GET IT ON
              </span>
              <span className="mt-1 text-lg font-semibold tracking-tight">
                Google Play
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
