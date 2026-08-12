// contact.js — entry point for contact.html

import { initNavigation, initFooterDates } from "./modules/site.mjs";
import { getContactDetails, saveContactDetails } from "./modules/storage.mjs";

initNavigation();
initFooterDates();

const form = document.querySelector("#contact-form");
const nameField = document.querySelector("#name");
const emailField = document.querySelector("#email");
const timestamp = document.querySelector("#timestamp");
const notice = document.querySelector("#saved-notice");

timestamp.value = new Date().toISOString();

// Fill in the details this visitor used the last time they wrote
const saved = getContactDetails();

if (saved) {
  nameField.value = saved.name;
  emailField.value = saved.email;
  notice.textContent = `Welcome back, ${saved.name}. Your name and email are filled in already.`;
}

form.addEventListener("submit", () => {
  saveContactDetails({ name: nameField.value, email: emailField.value });
});
