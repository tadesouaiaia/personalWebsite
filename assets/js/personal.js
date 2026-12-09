(() => {
  const input = document.querySelector("#publication-search");
  const type = document.querySelector("#publication-type");
  if (!input || !type) return;
  const entries = [...document.querySelectorAll(".publication")];
  const count = document.querySelector("#result-count");
  const empty = document.querySelector("#no-results");
  const update = () => {
    const words = input.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    entries.forEach((entry) => {
      const match = words.every((word) => entry.dataset.search.includes(word)) && (!type.value || entry.dataset.type === type.value);
      entry.hidden = !match;
      if (match) visible++;
    });
    count.textContent = `${visible} of ${entries.length} entries`;
    empty.hidden = visible !== 0;
  };
  input.addEventListener("input", update);
  type.addEventListener("change", update);
  update();
})();

(() => {
  const themeButton = document.querySelector("#theme-toggle");
  const syncTheme = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    themeButton.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} theme`);
    themeButton.setAttribute("aria-pressed", String(dark));
  };
  syncTheme();
  themeButton.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("site-theme", theme);
    } catch (_) {}
    syncTheme();
  });
  const dialog = document.querySelector("#site-search");
  const input = document.querySelector("#site-search-input");
  const results = document.querySelector("#site-search-results");
  const status = document.querySelector("#site-search-status");
  let index;
  let pending;
  const update = () => {
    results.replaceChildren();
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!index) return;
    if (!words.length) {
      status.textContent = "Type to search.";
      return;
    }
    const matches = index.filter((item) => words.every((word) => `${item.title} ${item.text}`.toLowerCase().includes(word)));
    status.textContent = matches.length
      ? `${matches.length} results${matches.length > 30 ? " · showing first 30" : ""}`
      : "No results. Try another term.";
    matches.slice(0, 30).forEach((item) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = item.url;
      a.textContent = item.title;
      const small = document.createElement("small");
      small.textContent = item.kind;
      a.append(small);
      li.append(a);
      results.append(li);
    });
  };
  const open = async () => {
    if (!dialog.open) dialog.showModal();
    input.focus();
    if (!index) {
      status.textContent = "Loading search…";
      try {
        pending ||= fetch(dialog.dataset.index).then((response) => {
          if (!response.ok) throw new Error("Search unavailable");
          return response.json();
        });
        index = await pending;
      } catch (_) {
        pending = undefined;
        status.textContent = "Search could not load. Close and reopen to retry.";
        return;
      }
    }
    update();
  };
  document.querySelector("#open-search").addEventListener("click", open);
  document.querySelector("#close-search").addEventListener("click", () => dialog.close());
  input.addEventListener("input", update);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dialog.open) {
      event.preventDefault();
      dialog.close();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      open();
    }
  });
})();
