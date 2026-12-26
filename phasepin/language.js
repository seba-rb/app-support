// No cookies, tracking, redirects or third-party requests.
const requested = new URLSearchParams(location.search).get("lang");
const preferred = /^es\b/i.test(navigator.language) ? "es" : "en";
const language = ["en", "es"].includes(requested) ? requested : preferred;
document.documentElement.lang = language;
document.title = document.querySelector('main[data-copy="' + language + '"] h1').textContent + " · Phasepin";
