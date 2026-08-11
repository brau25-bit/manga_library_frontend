export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="bg-[var(--color-dark)] text-[var(--color-paper-white)] border-t-4 border-[var(--color-primary)]"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          {/* Logo + System Title */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span
                className="bg-[var(--color-primary)] text-[var(--color-paper-white)] font-mono text-xs font-bold px-2 py-0.5"
                aria-hidden="true"
              >
                MGA
              </span>
              <span
                className="font-black text-lg uppercase tracking-widest text-[var(--color-paper-white)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Manga Library
              </span>
              <span
                className="text-[var(--color-primary)] font-bold text-sm"
                style={{ fontFamily: "var(--font-jp)" }}
              >
                漫画ライブラリ
              </span>
            </div>
            
            <p className="font-mono text-xs text-[var(--color-muted)] pl-0.5">
              DIGITAL EDITORIAL PUBLICATION SYSTEM // VOL.01 ARCHIVE TERMINAL
            </p>
          </div>

          {/* Copyright & Technical Details */}
          <div className="flex flex-col md:items-end gap-1 font-mono text-xs text-[var(--color-muted)]">
            <span className="text-[var(--color-primary)] font-bold">
              ● SYSTEM STATUS: ONLINE
            </span>
            <span>
              © {year} MANGA LIBRARY ARCHIVE. ALL RIGHTS RESERVED.
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}
