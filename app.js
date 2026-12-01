(function () {
  const [anio, mes, dia] = FECHA_INICIO.split("-").map(Number);
  const startDate = new Date(anio, mes - 1, dia);
  startDate.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffTime = today - startDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

  let previewMode = diffDays < 1;
  let maxUnlockedDay = previewMode
    ? DIAS_CONTENIDO.length
    : Math.min(Math.max(diffDays, 1), 365);

  let currentDay = maxUnlockedDay;

  const elSubtitle = document.getElementById("headerSubtitle");
  const elProgressLabel = document.getElementById("progressLabel");
  const elProgressPercent = document.getElementById("progressPercent");
  const elProgressFill = document.getElementById("progressFill");

  const elCardDayNumber = document.getElementById("cardDayNumber");
  const elCardTheme = document.getElementById("cardTheme");
  const elCardDate = document.getElementById("cardDate");
  const elCardTitle = document.getElementById("cardTitle");
  const elMedia = document.getElementById("mediaContainer");
  const elCardBody = document.getElementById("cardBody");
  const elCardSignature = document.getElementById("cardSignature");
  const elPromptBox = document.getElementById("promptBox");
  const elPromptText = document.getElementById("promptText");

  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const elNavIndicator = document.getElementById("navIndicator");

  const calendarSection = document.getElementById("calendarSection");
  const dayCard = document.getElementById("dayCard");
  const daysGrid = document.getElementById("daysGrid");

  const themeConfig = {
    2: { cls: "theme-music", color: "#a855f7", icon: "♪", sig: "— Style (en modo soundtrack)" },
    3: { cls: "theme-screen", color: "#38bdf8", icon: "🎬", sig: "— Style (desde mi pantalla)" },
    4: { cls: "theme-warm", color: "#f59e0b", icon: "🌮", sig: "— Su servidor, Style" },
    5: { cls: "theme-ink", color: "#ec4899", icon: "✒️", sig: "— Esperando su respuesta, Style" },
    6: { cls: "theme-thought", color: "#10b981", icon: "🌙", sig: "— Style (pensando en usted)" },
    0: { cls: "theme-manuscript", color: "#d4a373", icon: "📖", sig: "— Borrador por Style" },
    1: { cls: "theme-style", color: "#818cf8", icon: "✦", sig: "— Style" }
  };

  function getDateObjectForDay(dayNum) {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + (dayNum - 1));
    return d;
  }

  function getDateForDay(dayNum) {
    const d = getDateObjectForDay(dayNum);
    return d.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function applyDayTheme(dayNum, temaText) {
    const d = getDateObjectForDay(dayNum);
    const weekday = d.getDay();
    const body = document.body;

    body.classList.remove(
      "theme-default",
      "theme-music",
      "theme-thought",
      "theme-screen",
      "theme-warm",
      "theme-ink",
      "theme-manuscript",
      "theme-style"
    );

    const currentTheme = themeConfig[weekday] || themeConfig[2];
    body.classList.add(currentTheme.cls);
    elCardTheme.textContent = `${currentTheme.icon} ${temaText}`;
    elCardSignature.textContent = currentTheme.sig;
  }

  function buildMediaEmbed(tipo, url) {
    if (!url || tipo === "ninguno") return "";

    if (tipo === "youtube") {
      let videoId = "";
      if (url.includes("v=")) {
        videoId = url.split("v=")[1].split("&")[0];
      } else if (url.includes("youtu.be/")) {
        videoId = url.split("youtu.be/")[1].split("?")[0];
      }
      if (!videoId) return "";
      return `<iframe height="240" src="https://www.youtube.com/embed/${videoId}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }

    if (tipo === "spotify") {
      const embedUrl = url.replace("open.spotify.com/", "open.spotify.com/embed/");
      return `<iframe height="152" src="${embedUrl}?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    }

    if (tipo === "imagen") {
      return `<img src="${url}" alt="Recuerdo del día" loading="lazy" />`;
    }

    return "";
  }

  function renderDay(dayNum) {
    currentDay = dayNum;
    const entry = DIAS_CONTENIDO.find((item) => item.dia === dayNum);

    elCardDayNumber.textContent = `DÍA ${dayNum}`;
    elCardDate.textContent = getDateForDay(dayNum);

    if (entry) {
      applyDayTheme(dayNum, entry.tema);
      elCardTitle.textContent = entry.titulo;
      elCardBody.textContent = entry.texto;

      const mediaHTML = buildMediaEmbed(entry.tipoMedia, entry.mediaUrl);
      if (mediaHTML) {
        elMedia.innerHTML = mediaHTML;
        elMedia.hidden = false;
      } else {
        elMedia.innerHTML = "";
        elMedia.hidden = true;
      }

      if (entry.pregunta) {
        elPromptText.textContent = entry.pregunta;
        elPromptBox.hidden = false;
      } else {
        elPromptBox.hidden = true;
      }
    } else {
      applyDayTheme(dayNum, "Próximamente");
      elCardTitle.textContent = "Aún escribiendo este recuerdo...";
      elCardBody.textContent =
        "Este día ya llegó en el calendario, pero todavía estoy terminando de preparar tu sorpresa para hoy.";
      elMedia.hidden = true;
      elPromptBox.hidden = true;
    }

    btnPrev.disabled = currentDay <= 1;
    btnNext.disabled = currentDay >= maxUnlockedDay;
    elNavIndicator.textContent = `Día ${currentDay} de ${maxUnlockedDay} desbloqueados`;
  }

  function updateHeader() {
    const pct = Math.round((maxUnlockedDay / 365) * 100);
    elProgressLabel.textContent = `Día ${maxUnlockedDay} de 365`;
    elProgressPercent.textContent = `${pct}%`;
    elProgressFill.style.width = `${Math.max(pct, 2)}%`;

    if (previewMode) {
      elSubtitle.textContent = "Modo Vista Previa activo (listo para estrenar el 1 de dic)";
    } else {
      elSubtitle.textContent = "Un pedacito de mí y de nosotros, cada día del año";
    }
  }

  function renderGrid() {
    daysGrid.innerHTML = "";
    const monthsMap = new Map();

    for (let i = 1; i <= 365; i++) {
      const d = getDateObjectForDay(i);
      const monthKey = `${d.getFullYear()}-${d.getMonth()}`;
      if (!monthsMap.has(monthKey)) {
        const label = d.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
        monthsMap.set(monthKey, { label, firstWeekday: d.getDay(), items: [] });
      }
      monthsMap.get(monthKey).items.push({ dayNum: i, date: d });
    }

    monthsMap.forEach((monthData) => {
      const block = document.createElement("div");
      block.className = "month-block";

      const title = document.createElement("div");
      title.className = "month-title";
      title.innerHTML = `<span>${monthData.label}</span><span style="font-size:0.75rem;opacity:0.7;">✦</span>`;
      block.appendChild(title);

      const weekdaysRow = document.createElement("div");
      weekdaysRow.className = "month-weekdays";
      ["D", "L", "M", "M", "J", "V", "S"].forEach((w) => {
        const span = document.createElement("span");
        span.textContent = w;
        weekdaysRow.appendChild(span);
      });
      block.appendChild(weekdaysRow);

      const daysContainer = document.createElement("div");
      daysContainer.className = "month-days";

      // Espacios vacíos para alinear el primer día del mes con su día de la semana
      for (let empty = 0; empty < monthData.firstWeekday; empty++) {
        const spacer = document.createElement("div");
        daysContainer.appendChild(spacer);
      }

      monthData.items.forEach(({ dayNum, date }) => {
        const btn = document.createElement("button");
        const unlocked = dayNum <= maxUnlockedDay;
        const weekday = date.getDay();
        const t = themeConfig[weekday] || themeConfig[2];

        // Fechas especiales (1 dic, 7 dic velitas, 16 jul cumple, 1ro de cada mes)
        const isSpecial =
          date.getDate() === 1 ||
          (date.getMonth() === 11 && date.getDate() === 7) ||
          (date.getMonth() === 6 && date.getDate() === 16);

        btn.className = `day-star ${unlocked ? "unlocked" : "locked"} ${
          dayNum === currentDay ? "active" : ""
        } ${isSpecial ? "special-date" : ""}`;
        btn.style.setProperty("--dot-color", t.color);
        btn.title = `Día ${dayNum} — ${getDateForDay(dayNum)}`;
        btn.innerHTML = `<span>${dayNum}</span><span class="cal-dot"></span>`;

        if (unlocked) {
          btn.addEventListener("click", () => {
            renderDay(dayNum);
            calendarSection.hidden = true;
            dayCard.hidden = false;
          });
        }
        daysContainer.appendChild(btn);
      });

      block.appendChild(daysContainer);
      daysGrid.appendChild(block);
    });
  }

  btnPrev.addEventListener("click", () => {
    if (currentDay > 1) renderDay(currentDay - 1);
  });

  btnNext.addEventListener("click", () => {
    if (currentDay < maxUnlockedDay) renderDay(currentDay + 1);
  });

  document.getElementById("btnToday").addEventListener("click", () => {
    calendarSection.hidden = true;
    dayCard.hidden = false;
    renderDay(maxUnlockedDay);
  });

  document.getElementById("btnOpenMap").addEventListener("click", () => {
    renderGrid();
    dayCard.hidden = true;
    calendarSection.hidden = false;
  });

  document.getElementById("btnCloseMap").addEventListener("click", () => {
    calendarSection.hidden = true;
    dayCard.hidden = false;
  });

  document.getElementById("btnCopyReply").addEventListener("click", () => {
    const textToCopy = `Respuesta al Día ${currentDay} ("${elPromptText.textContent}"):\n`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      const toast = document.getElementById("toast");
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2600);
    });
  });

  let taps = 0;
  document.getElementById("secretTrigger").addEventListener("click", () => {
    taps++;
    if (taps >= 5) {
      previewMode = !previewMode;
      maxUnlockedDay = previewMode ? 365 : Math.min(Math.max(diffDays, 1), 365);
      updateHeader();
      renderDay(1);
      taps = 0;
    }
  });

  updateHeader();
  renderDay(currentDay);
})();