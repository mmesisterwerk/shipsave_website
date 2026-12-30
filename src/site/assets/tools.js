(() => {
  const box = document.querySelector("[data-tool]");
  if (!box) return;
  const { tool, locale, currency } = box.dataset;
  const fields = Object.fromEntries([...box.querySelectorAll("input,select")].map((el) => [el.name, el]));
  const action = (name) => box.querySelector('[data-action="' + name + '"]');
  const output = (name) => box.querySelector('[data-value="' + name + '"]');
  const error = box.querySelector(".tool-error");
  const list = box.querySelector(".sample-list");
  const table = document.querySelector(".tool-comparison tbody");
  const money = new Intl.NumberFormat(locale, { style: "currency", currency });
  const number = new Intl.NumberFormat(locale);
  const cents = (key) => Math.round(fields[key].valueAsNumber * 100);
  const set = (key, value) => {
    output(key).textContent = value;
  };
  const amount = (key, n) => set(key, money.format(n / 100));
  let rows = [];
  let previous = "";
  function warn(message, field) {
    error.textContent = message;
    error.hidden = !message;
    if (field) field.setAttribute("aria-invalid", "true");
    for (const button of box.querySelectorAll("button")) button.disabled = !!message;
    if (message) {
      rows = [];
      previous = "";
      list?.replaceChildren();
      for (const result of box.querySelectorAll("dd")) result.textContent = "—";
    }
  }
  function generate(n) {
    const prefix = fields.prefix.value.toUpperCase() + "-";
    const codes = new Set();
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    while (codes.size < n) {
      const bytes = crypto.getRandomValues(new Uint8Array(10));
      codes.add(prefix + Array.from(bytes, (v) => chars[v % 32]).join(""));
    }
    return Array.from(codes, (code) => ({ code }));
  }
  const sample = Array.from({ length: 12 }, (_, i) => ({
    code: "DEMO-" + String(i + 1).padStart(3, "0"),
    used: i % 3 === 0,
  }));
  function displayRows() {
    set("quantity", number.format(rows.length));
    const visible = tool === "csv" ? rows : rows.slice(0, 4);
    list.replaceChildren(
      ...visible.map((row) => {
        const li = document.createElement("li");
        li.textContent = row.code;
        if (tool === "csv") {
          const status = document.createElement("span");
          status.textContent = row.used ? box.dataset.redeemed : box.dataset.available;
          li.append(status);
        }
        return li;
      }),
    );
    if (rows.length > visible.length) {
      const li = document.createElement("li");
      li.textContent = "+ " + number.format(rows.length - visible.length);
      list.append(li);
    }
  }
  const copy = action("copy");
  const copyLabel = copy?.textContent;
  function refresh() {
    if (tool === "products") {
      fields.minimum.disabled = fields.rule.value === "all";
      fields.minimum.closest("label").hidden = fields.minimum.disabled;
    }
    if (tool === "combo") fields.discount.max = fields.kind.value === "percent" ? 100 : 999999;
    let valid = true;
    for (const field of Object.values(fields)) {
      field.removeAttribute("aria-invalid");
      if (!field.checkValidity()) {
        valid = false;
        field.setAttribute("aria-invalid", "true");
      }
    }
    if (!valid) return warn(box.dataset.invalid);
    warn("");
    switch (tool) {
      case "generator":
      case "bulk": {
        const n = fields.quantity?.valueAsNumber || 1;
        const id = fields.prefix.value + "-" + n;
        if (previous === id) return;
        previous = id;
        rows = generate(n);
        if (tool === "generator") {
          set("code", rows[0].code);
          copy.textContent = copyLabel;
        } else displayRows();
        break;
      }
      case "csv":
        rows = sample.filter(
          (row) => fields.filter.value === "all" || row.used === (fields.filter.value === "used"),
        );
        displayRows();
        break;
      case "combo": {
        const subtotal = cents("basket");
        const discount = Math.min(
          subtotal,
          fields.kind.value === "percent"
            ? Math.round((subtotal * cents("discount")) / 10000)
            : cents("discount"),
        );
        amount("discount", discount);
        amount("saved", discount + cents("standard"));
        amount("express", subtotal - discount + cents("express"));
        amount("standard", subtotal - discount);
        break;
      }
      case "products": {
        const eligible = cents("eligible"),
          other = cents("other");
        const discount = Math.round(eligible / 10);
        const free =
          eligible > 0 && (fields.rule.value === "all" ? other === 0 : eligible >= cents("minimum"));
        const postage = free ? 0 : cents("postage");
        amount("discount", discount);
        amount("postage", postage);
        amount("total", eligible + other - discount + postage);
        break;
      }
      case "shipping": {
        const rate = cents("margin") - cents("discount");
        if (rate <= 0) return warn(box.dataset.impossible, fields.margin);
        amount("threshold", Math.ceil(((cents("postage") + cents("target")) * 10000) / rate));
        break;
      }
      case "newsletter": {
        const fresh =
          fields.list.valueAsNumber - fields.duplicates.valueAsNumber - fields.assigned.valueAsNumber;
        if (fresh < 0)
          return warn(
            box.dataset.invalid,
            fields.duplicates.valueAsNumber > fields.list.valueAsNumber ? fields.duplicates : fields.assigned,
          );
        set("fresh", number.format(fresh));
        set("batches", number.format(Math.ceil(fresh / 1000)));
        break;
      }
      case "compare": {
        const chosen = fields.choice.selectedIndex;
        [...table.rows].forEach((row, i) => row.classList.toggle("chosen", chosen === i));
        set("match", table.rows[chosen].cells[0].textContent);
        break;
      }
      case "plans": {
        const paid = !["single", "products", "shipping", "export"].includes(fields.need.value);
        const selected = fields.currency.selectedOptions[0];
        const format = new Intl.NumberFormat(locale, { currency: selected.value, style: "currency" });
        const price = Number(selected.dataset.price);
        const annual = Number(selected.dataset.yearly);
        set("yearly", format.format(paid ? annual : 0));
        set("plan", paid ? "Pro" : "Free");
        set("price", format.format(paid ? price : 0));
        [...table.rows].forEach((row, i) => {
          row.classList.toggle("chosen", i === Number(paid));
          row.cells[2].querySelector("span").textContent = format.format(i ? price : 0);
          row.cells[3].querySelector("span").textContent = format.format(i ? annual : 0);
        });
      }
    }
  }
  box.addEventListener("input", refresh);
  box.addEventListener("change", refresh);
  action("generate")?.addEventListener("click", () => {
    previous = "";
    refresh();
  });
  action("download")?.addEventListener("click", () =>
    downloadCodes(box, rows, "dealduo-" + tool + ".csv", tool === "bulk"),
  );
  copy?.addEventListener("click", async () => {
    const code = rows[0].code;
    try {
      await navigator.clipboard.writeText(code);
      if (rows[0]?.code === code) copy.textContent = copy.dataset.copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(output("code"));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      if (document.execCommand("copy")) copy.textContent = copy.dataset.copied;
    }
  });
  refresh();
})();
