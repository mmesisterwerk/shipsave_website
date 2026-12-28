// Match the Shopify app's localized headers, UTF-8 BOM, semicolons and CRLF.
function downloadCodes(container, rows, filename, onlyCodes = false) {
  if (!rows.length || rows.some(({ code }) => !/^[A-Z0-9][A-Z0-9-]+$/.test(code))) return;
  const { header, redeemed, available } = container.dataset;
  const lines = [onlyCodes ? header.split(";")[0] : header];
  for (const { code, used } of rows) {
    lines.push(onlyCodes ? code : [code, used ? redeemed : available, Number(used)].join(";"));
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\uFEFF", lines.join("\r\n")], { type: "text/csv;charset=utf-8" }),
  );
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
