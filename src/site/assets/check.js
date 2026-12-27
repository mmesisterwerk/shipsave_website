(() => {
  const form = document.querySelector("#calculator");
  if (!form) return;
  const fields = form.elements;
  const byId = id => document.getElementById(id);
  const currency = form.dataset.currency;
  const money = new Intl.NumberFormat(document.documentElement.lang, {style: "currency", currency});
  const cents = key => Math.round(fields[key].valueAsNumber * 100);

  function update() {
    const percent = fields.kind.value === "percent";
    const mode = fields.mode.value;
    fields.amount.max = percent ? 100 : 999999;
    byId("unit").textContent = percent ? "(%)" : "(" + currency + ")";
    fields.cap.disabled = byId("cap").hidden = mode !== "2";
    const valid = form.checkValidity();
    byId("invalid").hidden = valid;
    byId("totals").hidden = !valid;
    const active = cents("basket") >= cents("minimum");
    byId("below").hidden = !valid || active;
    if (!valid) return;
    const basket = cents("basket");
    const amount = percent ? Math.round(basket * cents("amount") / 10000) : cents("amount");
    const net = active ? Math.max(0, basket - amount) : basket;
    const cheapest = Math.min(cents("standard"), cents("express"));
    for (const [service,id] of [["standard","normal"],["express","fast"]]) {
      const rate = cents(service);
      const waived = active && [service === "standard", rate === cheapest, rate <= cents("cap"), true][mode];
      byId(id).textContent = money.format((net + (waived ? 0 : rate)) / 100);
    }
  }

  form.addEventListener("input", update);
  form.addEventListener("reset", () => requestAnimationFrame(update));
  form.addEventListener("submit", event => event.preventDefault());
  update();
})();
