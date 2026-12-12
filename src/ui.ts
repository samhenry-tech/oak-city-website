/** Shared rail: header, sections, and footer start and end on the same edges. */
export const container = "mx-auto w-full max-w-[1160px] px-5";

export const script =
  "font-display font-normal not-italic normal-case leading-[0.95] tracking-normal text-balance";

const headingBase = "font-sans font-bold uppercase leading-[1.05] tracking-[-0.03em] text-balance";

export const heading = `${headingBase} text-[clamp(1.7rem,3vw,2.45rem)]`;

export const headingSm = `${headingBase} text-[1.35rem]`;

export const eyebrow =
  "text-[0.75rem] font-semibold uppercase leading-none tracking-[0.18em] text-oak-deep";

export const btn =
  "inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center bg-btn px-5 text-center font-sans text-[0.75rem] font-semibold uppercase leading-none tracking-[0.16em] text-paper no-underline transition-colors duration-150 hover:bg-btn-hover";

export const textLink =
  "text-oak-deep underline decoration-1 underline-offset-[0.18em] hover:text-rose-deep";
