(() => {
  const root = document.documentElement;
  const toggle = document.querySelector("[data-theme-toggle]");
  let theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  const moonIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>';
  const sunIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function setTheme(nextTheme) {
    theme = nextTheme;
    root.dataset.theme = theme;
    toggle.innerHTML = theme === "dark" ? sunIcon : moonIcon;
    toggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
  }

  setTheme(theme);
  toggle.addEventListener("click", () => setTheme(theme === "dark" ? "light" : "dark"));

  const eventDate = new Date("2026-09-13T10:30:00+05:30").getTime();
  const countdown = document.querySelector("[data-countdown]");

  function updateCountdown() {
    const difference = eventDate - Date.now();
    if (difference <= 0) {
      countdown.innerHTML = "<p class=\"celebration-message\">Today is the day. Let the celebration begin!</p>";
      return;
    }

    const day = 1000 * 60 * 60 * 24;
    const hour = 1000 * 60 * 60;
    const minute = 1000 * 60;
    document.querySelector("[data-days]").textContent = Math.floor(difference / day);
    document.querySelector("[data-hours]").textContent = String(Math.floor((difference % day) / hour)).padStart(2, "0");
    document.querySelector("[data-minutes]").textContent = String(
      Math.floor((difference % hour) / minute),
    ).padStart(2, "0");
    document.querySelector("[data-seconds]").textContent = String(
      Math.floor((difference % minute) / 1000),
    ).padStart(2, "0");
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const shareButton = document.querySelector("[data-share]");
  const shareStatus = document.querySelector("[data-share-status]");

  shareButton.addEventListener("click", async () => {
    const shareData = {
      title: "Gopinath & Usha | Engagement Invitation",
      text: "Join us for the engagement of Gopinath S and Usha S on 13 September 2026 at 10:30 AM.",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        shareStatus.textContent = "Thank you for sharing our celebration.";
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        shareStatus.textContent = "Invitation link copied.";
      } else {
        shareStatus.textContent = "Copy the page address from your browser to share.";
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        shareStatus.textContent = "Copy the page address from your browser to share.";
      }
    }
  });
})();
