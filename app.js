const logoOptions = document.querySelectorAll(".logo-option");
const stampOptions = document.querySelectorAll(".stamp-option");
const signature = document.querySelector(".print-signature");

function selectOption(options, selected, key) {
  options.forEach((option) => {
    const active = option === selected;
    option.classList.toggle("selected", active);
    option.setAttribute("aria-pressed", String(active));
  });
  localStorage.setItem(key, selected.dataset[key.replace("namad-", "")]);
}

function restoreChoice(options, key, dataKey) {
  const saved = localStorage.getItem(key);
  const selected = [...options].find((option) => option.dataset[dataKey] === saved) || options[0];
  options.forEach((option) => {
    const active = option === selected;
    option.classList.toggle("selected", active);
    option.setAttribute("aria-pressed", String(active));
  });
  return selected;
}

function updatePrintStamp(stamp) {
  signature.dataset.stamp = stamp;
  signature.dataset.logo = localStorage.getItem("namad-logo") || "seal";
}

logoOptions.forEach((option) => option.addEventListener("click", () => {
  selectOption(logoOptions, option, "namad-logo");
  updatePrintStamp(localStorage.getItem("namad-stamp") || "round");
}));

stampOptions.forEach((option) => option.addEventListener("click", () => {
  selectOption(stampOptions, option, "namad-stamp");
  updatePrintStamp(option.dataset.stamp);
}));

const activeLogo = restoreChoice(logoOptions, "namad-logo", "logo");
const activeStamp = restoreChoice(stampOptions, "namad-stamp", "stamp");
updatePrintStamp(activeStamp.dataset.stamp);
if (!localStorage.getItem("namad-logo")) localStorage.setItem("namad-logo", activeLogo.dataset.logo);

document.querySelectorAll("#print-report, #print-report-secondary").forEach((button) => {
  button.addEventListener("click", () => window.print());
});
