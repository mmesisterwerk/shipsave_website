(() => {
  const id = (key) => document.getElementById(key);
  const form = id("calculator");
  const fields = form.elements;
  const locale = document.documentElement.lang;
  const currency = form.dataset.currency;
  const money = new Intl.NumberFormat(locale, { style: "currency", currency });
  const cents = (key) => Math.round(fields[key].valueAsNumber * 100);
  const series = id("series");
  const filter = id("filter");
  const query = id("query");
  const generator = id("generate");
  const tabs = Array.from(id("demo-mode").querySelectorAll("button"));
  let combo = true;
  let codes = [],
    matches = [],
    limit = 5;

  const compare = [...id("before-after").querySelectorAll("button")];
  compare.forEach((button, i) =>
    button.addEventListener("click", () => {
      compare.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
      document.querySelectorAll("[data-receipt]").forEach((el) => {
        el.hidden = el.dataset.receipt !== String(i === 1);
      });
    }),
  );

  function update() {
    const percent = fields.kind.value === "percent";
    const mode = fields.mode.value;
    fields.amount.max = percent ? 100 : 999999;
    id("unit").textContent = percent ? "(%)" : "(" + currency + ")";
    fields.cap.disabled = id("cap").hidden = !combo || mode !== "2";
    const valid = form.checkValidity();
    id("invalid").hidden = valid;
    id("totals").hidden = !valid;
    const active = cents("basket") >= cents("minimum");
    id("below").hidden = !valid || active;
    const settings = form.querySelector("details");
    if (!fields.standard.validity.valid || !fields.express.validity.valid) settings.open = true;
    if (!valid) return;
    const basket = cents("basket");
    const amount = percent ? Math.round((basket * cents("amount")) / 10000) : cents("amount");
    const net = active ? Math.max(0, basket - amount) : basket;
    const cheapest = Math.min(cents("standard"), cents("express"));
    for (const [service, key] of [
      ["standard", "normal"],
      ["express", "fast"],
    ]) {
      const rate = cents(service);
      const waived =
        combo && active && [service === "standard", rate === cheapest, rate <= cents("cap"), true][mode];
      id(key).textContent = money.format((net + (waived ? 0 : rate)) / 100);
    }
  }

  function displayRows() {
    const list = id("rows");
    list.replaceChildren();
    for (const entry of matches.slice(0, limit)) {
      const row = document.createElement("li"),
        label = document.createElement("span");
      row.textContent = entry.code;
      label.textContent = entry.status;
      label.className = entry.used ? "used" : "unused";
      row.append(label);
      list.append(row);
    }
    id("export").disabled = !matches.length;
    id("more").hidden = limit >= matches.length;
    id("count").textContent =
      matches.length.toLocaleString(locale) + " / " + codes.length.toLocaleString(locale);
  }
  function applyFilters() {
    const term = query.value.trim().toUpperCase();
    limit = 5;
    matches = codes.filter(
      (x) => x.code.includes(term) && (filter.value === "0" || x.used === (filter.value === "1")),
    );
    displayRows();
  }
  function generate() {
    const prefix = generator.elements.prefix.value.toUpperCase();
    const n = generator.elements.quantity.valueAsNumber;
    if (!generator.checkValidity()) return;
    const offset = Math.floor(Math.random() * 1e6);
    let used = 0;
    codes = Array.from({ length: n }, (_, i) => {
      const redeemed = i % 3 === 0 && i < n * 0.975;
      if (redeemed) used++;
      return {
        code: prefix + "-" + ((offset + i * 7919) % 1000000).toString().padStart(6, "0"),
        used: redeemed,
        status: redeemed ? series.dataset.used : series.dataset.unused,
      };
    });
    id("progress").max = n;
    id("progress").value = used;
    id("summary").textContent =
      series.dataset.used +
      " " +
      used.toLocaleString(locale) +
      " · " +
      series.dataset.unused +
      " " +
      (n - used).toLocaleString(locale);
    query.value = "";
    filter.value = "0";
    applyFilters();
  }
  generator.addEventListener("submit", (e) => {
    e.preventDefault();
    generate();
  });
  filter.addEventListener("change", applyFilters);
  query.addEventListener("input", applyFilters);
  id("more").addEventListener("click", () => {
    limit += 10;
    displayRows();
  });
  id("export").addEventListener("click", () => {
    if (!matches.length) return;
    const csv =
      ["code,status,uses", ...matches.map((r) => [r.code, r.status, Number(r.used)].join(","))].join("\r\n") +
      "\r\n";
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    link.download = "dealduo-demo.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  });

  function select(index) {
    tabs.forEach((b, i) => b.setAttribute("aria-pressed", i === index));
    form.hidden = index === 2;
    series.hidden = index !== 2;
    if (index === 2) {
      if (!codes.length) generate();
      return;
    }
    combo = index === 1;
    fields.mode.disabled = id("free-mode").hidden = !combo;
    id("demo-code").textContent = combo ? "DUO10" : "VIP";
    update();
  }
  tabs.forEach((b, i) => b.addEventListener("click", () => select(i)));
  document.querySelector("[data-batch]")?.addEventListener("click", () => select(2));
  document.querySelectorAll("[data-example]").forEach((b, i) =>
    b.addEventListener("click", () => {
      if (i === 2) {
        generator.elements.prefix.value = "TEAM";
        generator.elements.quantity.value = "200";
        generate();
        select(2);
      } else {
        form.reset();
        fields.kind.value = i === 1 ? "fixed" : "percent";
        fields.amount.value = i === 1 ? 15 : 10;
        select(i === 1 ? 0 : 1);
      }
      tabs[i === 2 ? 2 : 1 - i].focus({ preventScroll: true });
      id("check").scrollIntoView();
    }),
  );
  form.addEventListener("input", update);
  form.addEventListener("reset", () => requestAnimationFrame(update));
  form.addEventListener("submit", (e) => e.preventDefault());
  const mode = new URLSearchParams(location.search).get("demo");
  select(mode === "series" ? 2 : mode === "single" ? 0 : 1);
  const picker = id("currency");
  function setPrice() {
    const format = new Intl.NumberFormat(locale, { style: "currency", currency: picker.value });
    document.querySelector("[data-plan=Free]").textContent = format.format(0);
    document.querySelector("[data-plan=Pro]").textContent = format.format(
      Number(picker.selectedOptions[0].dataset.price),
    );
  }
  picker.addEventListener("change", setPrice);
  setPrice();
})();
