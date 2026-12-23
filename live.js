/* Loads the registration form, passes on where the visitor came from, and lets Tally fit the form's full height. */
(function () {
  const frame = document.getElementById("webinar-registration");
  if (!frame) return;
  const from = new URLSearchParams(window.location.search);
  const target = new URL(frame.getAttribute("data-base-src"));
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((key) => {
    const value = from.get(key);
    if (value) target.searchParams.set(key, value);
  });
  frame.setAttribute("data-tally-src", target.toString());
  if (window.Tally) window.Tally.loadEmbeds();
  else frame.src = target.toString();
})();
