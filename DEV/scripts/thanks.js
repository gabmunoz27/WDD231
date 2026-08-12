// thanks.js — entry point for thanks.html, shows what the visitor submitted

import { initNavigation, initFooterDates } from "./modules/site.mjs";

initNavigation();
initFooterDates();

const params = new URLSearchParams(window.location.search);

const fields = [
  ["name", "#summary-name"],
  ["email", "#summary-email"],
  ["topic", "#summary-topic"],
  ["message", "#summary-message"]
];

fields.forEach(([key, selector]) => {
  const target = document.querySelector(selector);

  if (target) {
    target.textContent = params.get(key) ?? "Not provided";
  }
});

const sentAt = params.get("timestamp");

if (sentAt) {
  document.querySelector("#summary-sent").textContent = new Date(sentAt).toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short"
  });
}
