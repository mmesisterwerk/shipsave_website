// Shared by the home page and the plan finder, including their static HTML.
export function planBenefits(product, plan) {
  return [1, 2, 3, 4, 5].map((n) => product[plan.toLowerCase() + n]);
}

// Fixed launch prices by Shopify billing currency, from pricing.md in the app repository.
export const prices = {
  "EUR": 4.99,
  "USD": 4.99,
  "GBP": 4.99,
  "CHF": 4.99,
  "AUD": 7.99,
  "BRL": 29.99,
  "CAD": 7.99,
  "CNY": 35.99,
  "CZK": 121.99,
  "DKK": 36.99,
  "HKD": 41.99,
  "IDR": 98350.99,
  "INR": 495.99,
  "JPY": 899,
  "KRW": 7099,
  "MXN": 105.99,
  "MYR": 21.99,
  "NOK": 52.99,
  "NZD": 9.99,
  "PHP": 341.99,
  "PLN": 21.99,
  "RON": 26.99,
  "SEK": 55.99,
  "SGD": 6.99,
  "THB": 180.99,
  "TWD": 176.99
};
