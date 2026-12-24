export function scrollToId(id: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("oblique:scroll", { detail: { id } }));
}
