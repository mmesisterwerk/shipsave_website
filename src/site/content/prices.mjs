// Shared by the home page and the plan finder, including their static HTML.
export function planBenefits(product, plan) {
  return [1, 2, 3, 4, 5].map((n) => product[plan.toLowerCase() + n]);
}

// Fixed launch prices by Shopify billing currency, from pricing.md in the app repository.
export const prices = {
  "EUR": 3.99,
  "USD": 3.99,
  "GBP": 3.99,
  "CHF": 3.99,
  "AUD": 6.99,
  "BRL": 23.99,
  "CAD": 5.99,
  "CNY": 28.99,
  "CZK": 97.99,
  "DKK": 29.99,
  "HKD": 32.99,
  "IDR": 78641.99,
  "INR": 395.99,
  "JPY": 699,
  "KRW": 5699,
  "MXN": 84.99,
  "MYR": 17.99,
  "NOK": 42.99,
  "NZD": 7.99,
  "PHP": 273.99,
  "PLN": 17.99,
  "RON": 20.99,
  "SEK": 44.99,
  "SGD": 5.99,
  "THB": 144.99,
  "TWD": 140.99
};

export function yearlyPrice(monthly) {
  return Math.round(monthly * 100) / 10;
}
