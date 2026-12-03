import type { PointerEvent } from "react";

/** Feeds cursor position to the `spotlight` utility as --mx / --my. */
export const trackPointer = (event: PointerEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
};
