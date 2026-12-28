(() => {
  const panel = document.querySelector("[data-library]");
  if (panel) {
    const search = panel.querySelector("input");
    const reset = panel.querySelector("[data-reset]");
    const filters = Array.from(panel.querySelectorAll("button[data-topic]"));
    const output = panel.querySelector("output");
    const empty = document.getElementById("no-results");
    const normalize = (s) =>
      s
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .replaceAll("ł", "l")
        .replaceAll("ß", "ss")
        .replace(/(\d)[ .,](?=\d{3}\b)/g, "$1")
        .replace(/[^\p{L}\p{N}]+/gu, " ")
        .trim();
    const groups = Array.from(document.querySelectorAll(".library-group"), (section) => ({
      section,
      items: Array.from(section.querySelectorAll(".guide-card"), (node) => ({
        node,
        text: normalize(node.textContent + " " + node.dataset.tags),
      })),
    }));
    const total = groups.reduce((n, g) => n + g.items.length, 0);
    const apply = () => {
      const active = filters.find((b) => b.dataset.topic === location.hash.slice(1)) || filters[0];
      const terms = normalize(search.value).split(" ");
      let count = 0;
      for (const button of filters) button.setAttribute("aria-pressed", String(button === active));
      for (const { section, items } of groups) {
        let shown = 0;
        for (const { node, text } of items) {
          node.hidden =
            !!(active.dataset.topic && section.dataset.topic !== active.dataset.topic) ||
            !terms.every((q) => text.includes(q));
          if (!node.hidden) shown++;
        }
        section.hidden = shown === 0;
        count += shown;
      }
      empty.hidden = count !== 0;
      reset.hidden = !search.value && !active.dataset.topic;
      output.textContent = count + " / " + total;
    };
    const choose = (key) => {
      history.replaceState(history.state, "", key ? "#" + key : location.href.split("#")[0]);
      apply();
    };
    filters.forEach((button) => button.addEventListener("click", () => choose(button.dataset.topic)));
    search.addEventListener("input", apply);
    reset.addEventListener("click", () => {
      search.value = "";
      choose("");
      search.focus();
    });
    addEventListener("hashchange", apply);
    addEventListener("pageshow", apply);
    panel.hidden = false;
    apply();
    // Hash navigation should show both the search box and selected filter.
    const revealFilters = () => {
      if (filters.some((b) => b.dataset.topic && "#" + b.dataset.topic === location.hash))
        panel.scrollIntoView({ block: "start", behavior: "instant" });
    };
    addEventListener("load", revealFilters, { once: true });
    addEventListener("hashchange", revealFilters);
  }
  const toc = document.querySelector(".guide-nav details");
  if (toc) {
    const large = matchMedia("(min-width:1000px)");
    const sync = () => {
      toc.open = large.matches;
    };
    large.addEventListener("change", sync);
    sync();
    toc.addEventListener("click", (e) => {
      if (!large.matches && e.target.closest("a")) toc.open = false;
    });
    const links = [...toc.querySelectorAll('a[href^="#"]')];
    const sections = links.map((a) => document.getElementById(a.hash.slice(1)));
    function highlight() {
      const current = sections.filter((s) => s && s.getBoundingClientRect().top <= 200).at(-1);
      links.forEach((a) => {
        if (current && a.hash === "#" + current.id) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    let busy = false;
    addEventListener(
      "scroll",
      () => {
        if (!busy) {
          busy = true;
          requestAnimationFrame(() => {
            highlight();
            busy = false;
          });
        }
      },
      { passive: true },
    );
    highlight();
  }
})();
