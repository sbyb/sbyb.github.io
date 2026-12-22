// Small progressive enhancements. The site is fully readable without them.

const root = document.documentElement;

// Light/dark toggle. Follows the OS until the visitor picks one, then remembers it.
document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
  const current = root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
});

// Email addresses are stored reversed in the HTML so simple scrapers can't read them.
for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-email]")) {
  const address = [...(link.dataset.email ?? "")].reverse().join("");
  link.href = `mailto:${address}`;
  if (link.hasAttribute("data-email-text")) link.textContent = address;
}

// Abstract / BibTeX disclosure buttons.
for (const button of document.querySelectorAll<HTMLButtonElement>("button[data-toggle]")) {
  const panel = document.getElementById(button.getAttribute("aria-controls") ?? "");
  if (!panel) continue;
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    panel.hidden = open;
  });
}

// Copy BibTeX.
for (const button of document.querySelectorAll<HTMLButtonElement>("button[data-copy]")) {
  const label = button.querySelector("[data-copy-label]");
  button.addEventListener("click", async () => {
    const source = document.getElementById(button.dataset.copy ?? "");
    if (!source) return;
    try {
      await navigator.clipboard.writeText(source.textContent?.trim() ?? "");
    } catch {
      return;
    }
    button.dataset.copied = "";
    if (label) label.textContent = "Copied";
    setTimeout(() => {
      delete button.dataset.copied;
      if (label) label.textContent = "Copy";
    }, 1600);
  });
}
