// 1. Jam Waktu Nyata (WIB / Asia/Jakarta) pada Bar Metadata Home
const clockEl = document.getElementById("wib-clock");

if (clockEl) {
  const updateWIBClock = () => {
    clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).format(new Date());
  };

  updateWIBClock();
  setInterval(updateWIBClock, 1000);
}

// 2. Animasi Text Scramble pada Logo OZISYNTAX_
const brandLogo = document.getElementById("brand-logo");

if (brandLogo) {
  const brandText = brandLogo.querySelector(".brand-text");
  const syntaxChars = "<>/#$01_XZ";
  let scrambleInterval = null;

  brandLogo.addEventListener("mouseenter", () => {
    let iteration = 0;
    const originalText = brandLogo.dataset.value;
    clearInterval(scrambleInterval);

    scrambleInterval = setInterval(() => {
      brandText.textContent = originalText
        .split("")
        .map((char, index) =>
          index < iteration
            ? originalText[index]
            : syntaxChars[Math.floor(Math.random() * syntaxChars.length)]
        )
        .join("");

      if (iteration >= originalText.length) {
        clearInterval(scrambleInterval);
      }
      iteration += 0.5;
    }, 30);
  });
}

// 3. Animasi Ketik (Typewriter) pada Subtitle Home
const typewriterEl = document.getElementById("typewriter");

if (typewriterEl) {
  const phrases = [
    "INFORMATION TECHNOLOGY STUDENT",
    "TROUBLESHOOTING & WEB ENTHUSIAST",
    "CREATIVE DIGITAL BUILDER"
  ];
  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    charIndex += isDeleting ? -1 : 1;
    typewriterEl.textContent = currentPhrase.substring(0, charIndex);

    let speed = isDeleting ? 40 : 75;

    if (!isDeleting && charIndex === currentPhrase.length) {
      speed = 2400;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  setTimeout(typeEffect, 2500);
}

// 4. Filter Kategori & Penghitung Otomatis (02/PROJECT & 04/EXPERIENCES)
const filterButtons = document.querySelectorAll(".filter-btn");
const filterableItems = document.querySelectorAll("[data-category]");
const counterEl = document.getElementById("project-count") || document.getElementById("exp-count");

if (filterButtons.length && filterableItems.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      filterableItems.forEach((item) => {
        const match = selected === "all" || item.dataset.category === selected;
        item.classList.toggle("is-hidden", !match);
        if (match) visibleCount++;
      });

      if (counterEl) {
        counterEl.textContent = String(visibleCount).padStart(2, "0");
      }
    });
  });
}

// 5. Modal Terminal Interaktif (Otomatis Aktif di Semua Halaman)
const terminalTriggers = document.querySelectorAll('.open-terminal, a[href="#run"]');

if (terminalTriggers.length) {
  let cliModal = document.getElementById("cli-modal");

  if (!cliModal) {
    cliModal = document.createElement("div");
    cliModal.className = "cli-backdrop";
    cliModal.id = "cli-modal";
    cliModal.setAttribute("aria-hidden", "true");
    cliModal.innerHTML = `
      <div class="cli-window" role="dialog" aria-label="OZISYNTAX Terminal">
        <div class="cli-header">
          <span class="cli-title">ozisyntax@uniga:~ (bash)</span>
          <button type="button" class="cli-close" id="cli-close">ESC / &times;</button>
        </div>
        <div class="cli-body" id="cli-output"></div>
        <form class="cli-input-row" id="cli-form">
          <span class="cli-prompt">$</span>
          <input type="text" id="cli-input" autocomplete="off" spellcheck="false" placeholder="Ketik 'help', 'whoami', 'stack', atau 'clear'..." />
        </form>
      </div>
    `;
    document.body.appendChild(cliModal);
  }

  const closeTerminalBtn = cliModal.querySelector("#cli-close");
  const cliForm = cliModal.querySelector("#cli-form");
  const cliInput = cliModal.querySelector("#cli-input");
  const cliOutput = cliModal.querySelector("#cli-output");

  const cliCommands = {
    help: "Perintah tersedia: <span class='cli-cyan'>whoami</span>, <span class='cli-cyan'>stack</span>, <span class='cli-cyan'>status</span>, <span class='cli-cyan'>clear</span>, <span class='cli-cyan'>exit</span>",
    whoami: "OZISYNTAX_ — Mahasiswa Fakultas Komunikasi dan Informasi, Universitas Garut.",
    stack: "Frontend: HTML5, CSS3, JavaScript | Backend & Tools: PHP, Node.js, MySQL, Linux Troubleshooting.",
    status: "<span class='cli-lime'>[OK]</span> Sistem aktif. Terbuka untuk kolaborasi proyek web & IT."
  };

  const printTerminal = (html) => {
    const p = document.createElement("p");
    p.innerHTML = html;
    cliOutput.appendChild(p);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  };

  const showTerminal = (e) => {
    if (e) e.preventDefault();
    cliModal.classList.add("is-open");
    cliModal.setAttribute("aria-hidden", "false");
    if (!cliOutput.innerHTML) {
      printTerminal("<span class='cli-lime'>OZISYNTAX_ OS v2.6</span> — Ketik <span class='cli-cyan'>help</span> untuk melihat daftar perintah.");
    }
    setTimeout(() => cliInput.focus(), 50);
  };

  const hideTerminal = () => {
    cliModal.classList.remove("is-open");
    cliModal.setAttribute("aria-hidden", "true");
  };

  terminalTriggers.forEach((btn) => btn.addEventListener("click", showTerminal));
  closeTerminalBtn.addEventListener("click", hideTerminal);

  cliModal.addEventListener("click", (e) => {
    if (e.target === cliModal) hideTerminal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && cliModal.classList.contains("is-open")) {
      hideTerminal();
    }
  });

  cliForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = cliInput.value.trim();
    if (!raw) return;

    const cmd = raw.toLowerCase();
    printTerminal(`<span class="cli-lime">$</span> ${raw}`);
    cliInput.value = "";

    if (cmd === "clear") {
      cliOutput.innerHTML = "";
    } else if (cmd === "exit") {
      hideTerminal();
    } else if (cliCommands[cmd]) {
      printTerminal(cliCommands[cmd]);
    } else {
      printTerminal(`Perintah tidak dikenali: <span class="cli-cyan">${raw}</span>. Ketik <b>help</b>.`);
    }
  });
}