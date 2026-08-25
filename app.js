(() => {
  const root = document.documentElement;
  root.classList.add("js");
  const body = document.body;
  const opening = document.querySelector("[data-opening]");
  const openButton = document.querySelector("[data-open-invitation]");
  const header = document.querySelector("[data-header]");
  const petals = document.querySelector("[data-petals]");

  function releasePetals() {
    for (let index = 0; index < 22; index += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
      petal.style.setProperty("--fall-duration", `${4 + Math.random() * 3}s`);
      petal.style.setProperty("--fall-delay", `${Math.random() * 1.2}s`);
      petals.appendChild(petal);
      petal.addEventListener("animationend", () => petal.remove());
    }
  }

  openButton.addEventListener("click", () => {
    if (opening.classList.contains("is-opening")) return;
    openButton.disabled = true;
    opening.classList.add("is-opening");
    releasePetals();
    window.setTimeout(() => {
      opening.classList.add("is-opened");
    }, 1900);
    window.setTimeout(() => {
      body.classList.remove("is-locked");
      body.classList.add("invitation-open");
      document.querySelector("#home").focus({ preventScroll: true });
    }, 2650);
  });

  window.addEventListener(
    "scroll",
    () => header.classList.toggle("is-scrolled", window.scrollY > 50),
    { passive: true },
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((section) => revealObserver.observe(section));

  const themeToggle = document.querySelector("[data-theme-toggle]");
  let theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const moon =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>';
  const sun =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function setTheme(nextTheme) {
    theme = nextTheme;
    root.dataset.theme = theme;
    themeToggle.innerHTML = theme === "dark" ? sun : moon;
    themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
  }

  setTheme(theme);
  themeToggle.addEventListener("click", () => setTheme(theme === "dark" ? "light" : "dark"));

  const musicButton = document.querySelector("[data-music]");
  let audioContext;
  let musicTimer;
  let isPlaying = false;
  let droneNodes = [];

  function playTone(frequency, duration, delay = 0, type = "sine", volume = 0.025) {
    const oscillator = audioContext.createOscillator();
    const harmonic = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    harmonic.type = "sine";
    harmonic.frequency.value = frequency * 2;
    filter.type = "lowpass";
    filter.frequency.value = 1800;
    gain.gain.setValueAtTime(0, audioContext.currentTime + delay);
    gain.gain.linearRampToValueAtTime(volume, audioContext.currentTime + delay + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + delay + duration);
    oscillator.connect(filter);
    harmonic.connect(filter);
    filter.connect(gain).connect(audioContext.destination);
    oscillator.start(audioContext.currentTime + delay);
    harmonic.start(audioContext.currentTime + delay);
    oscillator.stop(audioContext.currentTime + delay + duration);
    harmonic.stop(audioContext.currentTime + delay + duration);
  }

  function playPhrase() {
    [196, 220, 247, 294, 330, 294, 247, 220].forEach((frequency, index) => {
      playTone(frequency, 1.35, index * 0.68, "triangle", 0.018);
    });
    playTone(392, 2.6, 1.3, "sine", 0.012);
    playTone(440, 2.8, 3.9, "sine", 0.01);
  }

  function startDrone() {
    const master = audioContext.createGain();
    master.gain.value = 0.012;
    master.connect(audioContext.destination);
    droneNodes = [98, 147].map((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.7 : 0.35;
      oscillator.connect(gain).connect(master);
      oscillator.start();
      return oscillator;
    });
  }

  function stopDrone() {
    droneNodes.forEach((oscillator) => oscillator.stop());
    droneNodes = [];
  }

  musicButton.addEventListener("click", async () => {
    if (!audioContext) audioContext = new AudioContext();
    if (audioContext.state === "suspended") await audioContext.resume();
    isPlaying = !isPlaying;
    musicButton.classList.toggle("is-playing", isPlaying);
    musicButton.setAttribute(
      "aria-label",
      isPlaying ? "Pause original copyright-free ceremonial ambience" : "Play original copyright-free ceremonial ambience",
    );

    if (isPlaying) {
      startDrone();
      playPhrase();
      musicTimer = window.setInterval(playPhrase, 6200);
    } else {
      window.clearInterval(musicTimer);
      stopDrone();
      await audioContext.suspend();
    }
  });

  const eventTime = new Date("2026-09-13T10:30:00+05:30").getTime();
  const countdown = document.querySelector("[data-countdown]");

  function updateCountdown() {
    const difference = eventTime - Date.now();
    if (difference <= 0) {
      countdown.innerHTML = "<p>Today is the day. Let the celebration begin!</p>";
      return;
    }

    const day = 86400000;
    const hour = 3600000;
    const minute = 60000;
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
