// Accordions: one open at a time per [data-accordion], toggle on the open row.
// Pure CSS animates (grid-template-rows), so a click mid-transition just reverses it.
export function initAccordions() {
  for (const root of document.querySelectorAll<HTMLElement>('[data-accordion]')) {
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-acc-item]'));
    const set = (item: HTMLElement, open: boolean) => {
      item.toggleAttribute('data-open', open);
      item.querySelector('.acc__btn')?.setAttribute('aria-expanded', String(open));
      item.querySelector('.acc__clip')?.toggleAttribute('inert', !open);
    };
    for (const item of items) {
      item.querySelector('.acc__btn')?.addEventListener('click', () => {
        const willOpen = !item.hasAttribute('data-open');
        for (const other of items) if (other !== item) set(other, false);
        set(item, willOpen);
      });
    }
  }
}
