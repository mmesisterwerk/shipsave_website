// Count single-use codes, independently of page views or email sends.
(() => {
  const box = document.querySelector("[data-redemption]");
  if (!box) return;
  const inputs = [...box.querySelectorAll("input")];
  const [all, distributed, available] = box.querySelectorAll("output");
  const error = box.querySelector("[role=alert]");
  const locale = document.documentElement.lang;
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2 });
  const number = new Intl.NumberFormat(locale);
  const rate = (used, total) => total ? percent.format(used / total) : "–";

  function calculate() {
    const values = inputs.map((input) => input.valueAsNumber);
    const [created, issued, used] = values;
    const valid = values.every((n) => Number.isSafeInteger(n) && n >= 0)
      && used <= issued && issued <= created;
    error.hidden = valid;
    all.value = valid ? rate(used, created) : "–";
    distributed.value = valid ? rate(used, issued) : "–";
    available.value = valid ? number.format(created - issued) : "–";
  }

  box.addEventListener("input", calculate);
  box.querySelector("button").addEventListener("click", () => {
    inputs.forEach((input) => { input.value = input.defaultValue; });
    calculate();
  });
  calculate();
  box.hidden = false;
})();
