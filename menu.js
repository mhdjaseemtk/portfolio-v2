export function bindMenu(dialog, toggle, updateCurrentLink) {
  function setOpen(open) {
    if (open === dialog.open) return;
    if (open) {
      updateCurrentLink();
      dialog.scrollTop = 0;
      dialog.showModal();
    } else {
      dialog.close();
      toggle.focus({ preventScroll: true });
    }
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => setOpen(!dialog.open));
  dialog.querySelector(".a-drawer__close").addEventListener("click", () => setOpen(false));
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    setOpen(false);
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left) setOpen(false);
    }
    if (event.target.closest("a[href]")) setOpen(false);
  });

  return setOpen;
}
