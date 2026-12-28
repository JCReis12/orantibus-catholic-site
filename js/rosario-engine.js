// ORANTIBUS — Motor Imersivo de Progressão do Santo Terço Mariano
// Fluxo: Sinal da Cruz -> Credo -> Preliminares -> 5 Mistérios (Anúncio + Contas) -> Salve Rainha -> Sinal da Cruz

window.OrantibusRosaryEngine = (function () {
  const ORDINAL_WORDS = ["primeiro", "segundo", "terceiro", "quarto", "quinto"];

  function buildSequence(groupData) {
    const groupAdjectiveLower = (groupData.shortName || "gozoso").toLowerCase();
    const introLabels = ["Sinal da Cruz", "Oferecimento do Terço"];
    const introImage = "../img/terco/santissima-trindade.jpg";
    const introAlt = "Santíssima Trindade — Pai, Filho e Espírito Santo com os Santos";
    const steps = [
      {
        stageId: "sinal",
        stageIndex: 0,
        mysteryIndex: -1,
        isAnnouncement: false,
        showOnScreen: true,
        prayerKey: "sinalDaCruz",
        customImage: introImage,
        customAlt: introAlt,
        pillPrompt: "Faça o Sinal da Cruz",
        asideTitle: "Sinal da Santa Cruz",
        asideSubtitle: "Orações Iniciais • 1 de 2",
        dotsLabels: introLabels,
        dotIndex: 0,
        nextLabel: "Avançar"
      },
      {
        stageId: "sinal",
        stageIndex: 0,
        mysteryIndex: -1,
        isAnnouncement: false,
        showOnScreen: true,
        prayerKey: "oferecimento",
        customImage: introImage,
        customAlt: introAlt,
        pillPrompt: "Reze o Oferecimento do Terço",
        asideTitle: "Oferecimento do Terço",
        asideSubtitle: "Orações Iniciais • 2 de 2",
        dotsLabels: introLabels,
        dotIndex: 1,
        nextLabel: "Avançar"
      },
      {
        stageId: "credo",
        stageIndex: 1,
        mysteryIndex: -1,
        isAnnouncement: false,
        showOnScreen: true,
        prayerKey: "credo",
        customImage: introImage,
        customAlt: introAlt,
        pillPrompt: "Reze o Credo",
        asideTitle: "Símbolo dos Apóstolos (Credo)",
        asideSubtitle: "Profissão de Fé",
        dotsLabels: ["Credo"],
        dotIndex: 0,
        nextLabel: "Avançar"
      }
    ];

    const prelimLabels = [
      "Pai-Nosso Inicial",
      "1ª Ave-Maria (pelo aumento da Fé)",
      "2ª Ave-Maria (pelo aumento da Esperança)",
      "3ª Ave-Maria (pelo aumento da Caridade)",
      "Glória ao Pai"
    ];

    steps.push({
      stageId: "preliminares",
      stageIndex: 2,
      mysteryIndex: -1,
      isAnnouncement: false,
      prayerKey: "paiNosso",
      pillPrompt: "Reze um Pai-Nosso",
      asideTitle: "Pai-Nosso Inicial",
      asideSubtitle: "Contas Iniciais • 1 de 5",
      dotsLabels: prelimLabels,
      dotIndex: 0,
      nextLabel: "Avançar"
    });

    const virtues = ["pelo aumento da Fé", "pelo aumento da Esperança", "pelo aumento da Caridade"];
    for (let i = 1; i <= 3; i++) {
      steps.push({
        stageId: "preliminares",
        stageIndex: 2,
        mysteryIndex: -1,
        isAnnouncement: false,
        prayerKey: "aveMaria",
        pillPrompt: "Reze uma Ave-Maria",
        asideTitle: `${i}ª Ave-Maria (${virtues[i - 1]})`,
        asideSubtitle: `Contas Iniciais • ${i + 1} de 5`,
        dotsLabels: prelimLabels,
        dotIndex: i,
        nextLabel: "Avançar"
      });
    }

    steps.push({
      stageId: "preliminares",
      stageIndex: 2,
      mysteryIndex: -1,
      isAnnouncement: false,
      prayerKey: "gloriaSimples",
      pillPrompt: "Reze o Glória ao Pai",
      asideTitle: "Glória ao Pai",
      asideSubtitle: "Contas Iniciais • 5 de 5",
      dotsLabels: prelimLabels,
      dotIndex: 4,
      nextLabel: "Ir ao 1º Mistério"
    });

    // 5 Mistérios: Tela de Anúncio + Pai-Nosso + 10 Ave-Marias + Glória ao Pai + Ó meu Jesus
    const decadeDotLabels = [
      "Pai-Nosso",
      "1ª Ave-Maria",
      "2ª Ave-Maria",
      "3ª Ave-Maria",
      "4ª Ave-Maria",
      "5ª Ave-Maria",
      "6ª Ave-Maria",
      "7ª Ave-Maria",
      "8ª Ave-Maria",
      "9ª Ave-Maria",
      "10ª Ave-Maria",
      "Glória ao Pai",
      "Ó meu Jesus"
    ];

    groupData.mysteries.forEach((m, idx) => {
      const stageIndex = 3 + idx;
      const ordWord = ORDINAL_WORDS[idx] || `${idx + 1}º`;

      // 1. Tela de Anúncio do Mistério (sem contas no topo, texto centralizado sobre a imagem)
      steps.push({
        stageId: `misterio-${idx + 1}`,
        stageIndex,
        mysteryIndex: idx,
        isAnnouncement: true,
        prayerKey: null,
        announcementLead: `Neste ${ordWord} mistério ${groupAdjectiveLower}, contemplamos:`,
        announcementTitle: m.title,
        pillPrompt: "",
        asideTitle: `${m.roman} Mistério ${groupData.shortName}`,
        asideSubtitle: m.ordinal,
        dotsLabels: [],
        dotIndex: -1,
        nextLabel: "Iniciar Mistério"
      });

      // 2. Pai-Nosso da Dezena (imagem limpa + pílula e bolinhas no topo)
      steps.push({
        stageId: `misterio-${idx + 1}`,
        stageIndex,
        mysteryIndex: idx,
        isAnnouncement: false,
        prayerKey: "paiNosso",
        pillPrompt: "Reze um Pai-Nosso",
        asideTitle: `Pai-Nosso • ${m.roman} Mistério`,
        asideSubtitle: `${m.ordinal} • Conta 1 de 13`,
        dotsLabels: decadeDotLabels,
        dotIndex: 0,
        nextLabel: "Avançar"
      });

      // 3. 10 Ave-Marias
      for (let b = 1; b <= 10; b++) {
        steps.push({
          stageId: `misterio-${idx + 1}`,
          stageIndex,
          mysteryIndex: idx,
          isAnnouncement: false,
          prayerKey: "aveMaria",
          pillPrompt: "Reze uma Ave-Maria",
          asideTitle: `${b}ª Ave-Maria • ${m.roman} Mistério`,
          asideSubtitle: `${m.ordinal} • ${b} de 10 Ave-Marias`,
          dotsLabels: decadeDotLabels,
          dotIndex: b,
          nextLabel: "Avançar"
        });
      }

      // 4. Glória ao Pai
      steps.push({
        stageId: `misterio-${idx + 1}`,
        stageIndex,
        mysteryIndex: idx,
        isAnnouncement: false,
        prayerKey: "gloriaSimples",
        pillPrompt: "Reze o Glória ao Pai",
        asideTitle: `Glória ao Pai • ${m.roman} Mistério`,
        asideSubtitle: `${m.ordinal} • Glória ao Pai`,
        dotsLabels: decadeDotLabels,
        dotIndex: 11,
        nextLabel: "Avançar"
      });

      // 5. Ó meu Jesus (Jaculatória de Fátima)
      steps.push({
        stageId: `misterio-${idx + 1}`,
        stageIndex,
        mysteryIndex: idx,
        isAnnouncement: false,
        prayerKey: "oMeuJesus",
        pillPrompt: "Reze: Ó meu Jesus",
        asideTitle: `Ó meu Jesus • ${m.roman} Mistério`,
        asideSubtitle: `${m.ordinal} • Jaculatória de Fátima`,
        dotsLabels: decadeDotLabels,
        dotIndex: 12,
        nextLabel: idx < 4 ? `Ir ao ${idx + 2}º Mistério` : "Ir ao Agradecimento"
      });
    });

    // Encerramento: Agradecimento + Salve Rainha + Sinal da Cruz (sempre com a obra da Coroação de Nossa Senhora)
    const closingLabels = ["Agradecimento", "Salve Rainha", "Sinal da Cruz Final"];
    const salveRainhaImage = "../img/terco/gloriosos/5-coroacao.jpg";
    const salveRainhaAlt = "Salve Rainha — A Coroação de Nossa Senhora como Rainha do Céu e da Terra";

    steps.push({
      stageId: "salve",
      stageIndex: 8,
      mysteryIndex: 4,
      isAnnouncement: false,
      showOnScreen: true,
      prayerKey: "agradecimento",
      customImage: salveRainhaImage,
      customAlt: salveRainhaAlt,
      pillPrompt: "Reze o Agradecimento",
      asideTitle: "Agradecimento (Infinitas Graças)",
      asideSubtitle: "Encerramento do Terço • 1 de 3",
      dotsLabels: closingLabels,
      dotIndex: 0,
      nextLabel: "Ir à Salve Rainha"
    });

    steps.push({
      stageId: "salve",
      stageIndex: 8,
      mysteryIndex: 4,
      isAnnouncement: false,
      prayerKey: "salveRainha",
      customImage: salveRainhaImage,
      customAlt: salveRainhaAlt,
      pillPrompt: "Reze a Salve Rainha",
      asideTitle: "Salve Rainha",
      asideSubtitle: "Encerramento do Terço • 2 de 3",
      dotsLabels: closingLabels,
      dotIndex: 1,
      nextLabel: "Avançar"
    });

    steps.push({
      stageId: "salve",
      stageIndex: 8,
      mysteryIndex: 4,
      isAnnouncement: false,
      prayerKey: "sinalDaCruz",
      customImage: salveRainhaImage,
      customAlt: salveRainhaAlt,
      pillPrompt: "Faça o Sinal da Cruz",
      asideTitle: "Sinal da Santa Cruz",
      asideSubtitle: "Encerramento do Terço • 3 de 3",
      dotsLabels: closingLabels,
      dotIndex: 2,
      nextLabel: "Concluir Terço"
    });

    return steps;
  }

  function init(config) {
    const params = new URLSearchParams(window.location.search);
    const defaultGroupKey =
      (window.OrantibusShared && window.OrantibusShared.getTodayMysteryRecommendation().key) || "gozosos";
    const groupKey =
      params.get("grupo") && window.OrantibusRosaryData.groups[params.get("grupo")]
        ? params.get("grupo")
        : defaultGroupKey;

    const groupData = window.OrantibusRosaryData.groups[groupKey];
    const sequence = buildSequence(groupData);

    // Por padrão inicia SEMPRE no Sinal da Cruz (índice 0).
    // Somente se vier ?misterio=1..5 explícito na URL, abre na tela de anúncio daquele mistério.
    let currentStepIndex = 0;
    const rawMysteryParam = params.get("misterio");
    if (rawMysteryParam) {
      const reqMystery = parseInt(rawMysteryParam, 10);
      if (!isNaN(reqMystery) && reqMystery >= 1 && reqMystery <= 5) {
        const idx = sequence.findIndex(
          (s) => s.stageId === `misterio-${reqMystery}` && s.isAnnouncement === true
        );
        if (idx >= 0) currentStepIndex = idx;
      }
    }

    let currentLang = "pt";
    let isAsideOpen = false; // Fechado por padrão para não obstruir a imagem

    function setText(id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    }

    function setHTML(id, val) {
      const el = document.getElementById(id);
      if (el) el.innerHTML = val;
    }

    function renderDots(step) {
      const container = document.getElementById("top-bead-dots");
      if (!container) return;

      container.innerHTML = "";
      if (!step.dotsLabels || step.dotsLabels.length === 0) return;

      const isDecade = step.dotsLabels.length === 13;

      step.dotsLabels.forEach((label, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.title = label;
        btn.setAttribute("aria-label", label);
        btn.onclick = () => selectStageDot(idx);

        // Micro-espaçamento discreto entre Pai-Nosso, 10 Ave-Marias e Glória
        const extraMargin = isDecade && (idx === 1 || idx === 11) ? " ml-1.5 sm:ml-2" : "";

        if (idx < step.dotIndex) {
          btn.className = `w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-secondary-container shadow-sm transition-all duration-200 hover:scale-125${extraMargin}`;
        } else if (idx === step.dotIndex) {
          btn.className = `w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-white ring-2 ring-secondary-container shadow-md scale-110 transition-all duration-200${extraMargin}`;
          btn.setAttribute("aria-current", "step");
        } else {
          btn.className = `w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-white/50 hover:bg-white/85 transition-all duration-200 hover:scale-125${extraMargin}`;
        }

        container.appendChild(btn);
      });
    }

    function updateAsideVisibility() {
      const aside = document.getElementById("prayer-aside");
      const backdrop = document.getElementById("prayer-aside-backdrop");
      const toggleBtn = document.getElementById("btn-toggle-aside");
      const toggleLabel = document.getElementById("btn-toggle-aside-label");

      if (!aside) return;

      if (isAsideOpen) {
        aside.classList.remove("translate-x-full", "pointer-events-none");
        aside.classList.add("translate-x-0");
        aside.setAttribute("aria-hidden", "false");
        if (backdrop) {
          backdrop.classList.remove("opacity-0", "pointer-events-none");
          backdrop.classList.add("opacity-100");
        }
        if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
        if (toggleLabel) toggleLabel.textContent = "Ocultar Oração";
      } else {
        aside.classList.add("translate-x-full", "pointer-events-none");
        aside.classList.remove("translate-x-0");
        aside.setAttribute("aria-hidden", "true");
        if (backdrop) {
          backdrop.classList.add("opacity-0", "pointer-events-none");
          backdrop.classList.remove("opacity-100");
        }
        if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
        if (toggleLabel) toggleLabel.textContent = "Oração";
      }
    }

    function render() {
      const step = sequence[currentStepIndex];
      const mystery = step.mysteryIndex >= 0 ? groupData.mysteries[step.mysteryIndex] : null;
      const prayer = step.prayerKey ? window.OrantibusRosaryData.prayers[step.prayerKey] : null;

      // Cabeçalho / pill do grupo
      setText("header-group-pill", groupData.name);

      // Imagem sacra de fundo ou marcador descritivo (limpo, protagonista)
      const imgEl = document.getElementById("mystery-artwork");
      const placeholderEl = document.getElementById("mystery-artwork-placeholder");
      const targetImgSrc = step.customImage || (mystery ? mystery.image : groupData.coverImage);
      const targetImgAlt = step.customAlt || (mystery ? mystery.title : groupData.name);
      const targetImgPosition =
        step.customImagePosition || (mystery && mystery.imagePosition) || "50% 50%";
      if (imgEl && targetImgSrc) {
        imgEl.classList.remove("hidden");
        if (placeholderEl) placeholderEl.classList.add("hidden");
        imgEl.style.objectPosition = targetImgPosition;
        if (imgEl.getAttribute("src") !== targetImgSrc) {
          imgEl.style.opacity = "0.75";
          imgEl.setAttribute("src", targetImgSrc);
          imgEl.alt = targetImgAlt;
          requestAnimationFrame(() => {
            imgEl.style.opacity = "1";
          });
        }
      } else {
        if (imgEl) {
          imgEl.classList.add("hidden");
          imgEl.removeAttribute("src");
        }
        if (placeholderEl) placeholderEl.classList.remove("hidden");
      }

      const artworkLabelEl = document.getElementById("mystery-artwork-label");
      const targetPlaceholder = mystery
        ? mystery.imagePlaceholder || `Imagem: ${mystery.title}`
        : groupData.coverPlaceholder || `Imagem dos ${groupData.name}`;
      if (artworkLabelEl) {
        artworkLabelEl.textContent = targetPlaceholder;
        artworkLabelEl.classList.toggle("opacity-0", Boolean(step.isAnnouncement || step.showOnScreen));
      }

      // Alternância entre Tela de Anúncio do Mistério vs Tela de Oração/Contas
      const announcementOverlay = document.getElementById("mystery-announcement-overlay");
      const centerPrayerOverlay = document.getElementById("center-prayer-overlay");
      const topBeadBar = document.getElementById("top-bead-bar");
      const topGradient = document.getElementById("top-subtle-gradient");

      if (step.isAnnouncement) {
        if (announcementOverlay) {
          announcementOverlay.classList.remove("hidden");
          announcementOverlay.classList.add("flex");
        }
        if (centerPrayerOverlay) {
          centerPrayerOverlay.classList.add("hidden");
          centerPrayerOverlay.classList.remove("flex");
        }
        if (topBeadBar) topBeadBar.classList.add("hidden");
        if (topGradient) topGradient.classList.add("opacity-0");

        setText("announcement-lead", step.announcementLead);
        setText("announcement-title", step.announcementTitle);
      } else {
        if (announcementOverlay) {
          announcementOverlay.classList.add("hidden");
          announcementOverlay.classList.remove("flex");
        }
        if (topBeadBar) topBeadBar.classList.remove("hidden");
        if (topGradient) topGradient.classList.remove("opacity-0");

        setText("top-prayer-pill", step.pillPrompt);
        renderDots(step);

        // Exibe a oração diretamente na frente da tela nas etapas iniciais e no Agradecimento
        if (centerPrayerOverlay) {
          if (step.showOnScreen && prayer) {
            centerPrayerOverlay.classList.remove("hidden");
            centerPrayerOverlay.classList.add("flex");
            setText("center-prayer-label", prayer.titlePt || step.asideTitle);
            setHTML("center-prayer-part1", (prayer.part1Pt || "").replace(/text-primary/g, "text-secondary-fixed"));
            setHTML("center-prayer-part2", (prayer.part2Pt || "").replace(/text-primary/g, "text-secondary-fixed"));
          } else {
            centerPrayerOverlay.classList.add("hidden");
            centerPrayerOverlay.classList.remove("flex");
          }
        }
      }

      // Conteúdo do Aside Lateral (Oração Escrita)
      setText("aside-step-subtitle", step.asideSubtitle);
      setText("aside-step-title", step.asideTitle);

      const vocalBlock = document.getElementById("aside-vocal-prayer-block");
      const announceBlock = document.getElementById("aside-announcement-block");
      const langSelector = document.getElementById("aside-lang-selector");

      if (prayer) {
        if (vocalBlock) vocalBlock.classList.remove("hidden");
        if (langSelector) langSelector.classList.remove("hidden");
        if (announceBlock) announceBlock.classList.add("hidden");

        setText("prayer-label-pt", prayer.labelPt);
        setHTML("prayer-part1-pt", prayer.part1Pt);
        setHTML("prayer-part2-pt", prayer.part2Pt);
        setText("prayer-label-la", prayer.labelLa);
        setHTML("prayer-part1-la", prayer.part1La);
        setHTML("prayer-part2-la", prayer.part2La);
      } else {
        if (vocalBlock) vocalBlock.classList.add("hidden");
        if (langSelector) langSelector.classList.add("hidden");
        if (announceBlock) announceBlock.classList.remove("hidden");
      }

      // Bloco de contexto do Mistério dentro do aside (oculto nas orações iniciais)
      const mysteryContextBox = document.getElementById("aside-mystery-context");
      if (mysteryContextBox) {
        if (mystery) {
          mysteryContextBox.classList.remove("hidden");
          setText("aside-mystery-title", mystery.title);
          setText("aside-mystery-quote", mystery.quote);
          setText("aside-mystery-reference", mystery.reference);
          setText("aside-mystery-fruit", `Fruto: ${mystery.fruit}`);
          setText("aside-mystery-meditation", mystery.meditation);
        } else {
          mysteryContextBox.classList.add("hidden");
        }
      }

      // Lista de etapas dentro do aside
      const stageButtons = document.querySelectorAll("[data-stage-index]");
      stageButtons.forEach((btn) => {
        const sIdx = parseInt(btn.getAttribute("data-stage-index"), 10);
        const mysterySlot = sIdx - 3;
        if (mysterySlot >= 0 && mysterySlot < 5) {
          const m = groupData.mysteries[mysterySlot];
          const labelSpan = btn.querySelector("[data-stage-label]");
          if (labelSpan) {
            labelSpan.textContent = `${m.roman} Mistério: ${m.shortTitle}`;
          }
        }

        btn.classList.remove(
          "bg-primary",
          "text-on-primary",
          "font-semibold",
          "bg-surface-container-low",
          "text-on-surface-variant",
          "text-outline",
          "line-through"
        );

        if (sIdx < step.stageIndex) {
          btn.classList.add("bg-surface-container-low", "text-outline", "line-through");
        } else if (sIdx === step.stageIndex) {
          btn.classList.add("bg-primary", "text-on-primary", "font-semibold");
        } else {
          btn.classList.add("bg-surface-container-low", "text-on-surface-variant");
        }
      });

      // Botões de navegação Anterior / Avançar
      const prevBtn = document.getElementById("btn-prev-bead");
      const nextBtnLabel = document.getElementById("btn-next-label");
      const stagePillBottom = document.getElementById("bottom-stage-indicator");

      if (prevBtn) prevBtn.disabled = currentStepIndex === 0;
      if (nextBtnLabel) nextBtnLabel.textContent = step.nextLabel || "Avançar";

      if (stagePillBottom) {
        if (step.isAnnouncement && mystery) {
          stagePillBottom.textContent = `${mystery.roman} Mistério ${groupData.shortName}`;
        } else if (mystery && step.stageIndex >= 3 && step.stageIndex <= 7) {
          const counterTxt =
            step.prayerKey === "paiNosso"
              ? "Pai-Nosso"
              : step.prayerKey === "gloriaSimples" || step.prayerKey === "gloria"
                ? "Glória"
                : step.prayerKey === "oMeuJesus"
                  ? "Ó meu Jesus"
                  : `${step.dotIndex}/10`;
          stagePillBottom.textContent = `${mystery.roman} Mistério · ${counterTxt}`;
        } else {
          stagePillBottom.textContent = step.asideTitle;
        }
      }
    }

    let isCompletionOpen = false;

    function openCompletionModal() {
      const modal = document.getElementById("rosary-complete-modal");
      if (!modal) return;
      if (isAsideOpen) togglePrayerAside(false);
      setText("rosary-complete-group", groupData.name);
      if (groupData.latinSubtitle) {
        setText("rosary-complete-subtitle", groupData.latinSubtitle);
      }
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      isCompletionOpen = true;
    }

    function closeCompletionModal() {
      const modal = document.getElementById("rosary-complete-modal");
      if (!modal) return;
      modal.classList.remove("flex");
      modal.classList.add("hidden");
      isCompletionOpen = false;
    }

    function restartRosary() {
      closeCompletionModal();
      currentStepIndex = 0;
      render();
    }

    function advanceBead() {
      if (currentStepIndex < sequence.length - 1) {
        currentStepIndex++;
        render();
      } else {
        openCompletionModal();
      }
    }

    function prevBead() {
      if (currentStepIndex > 0) {
        currentStepIndex--;
        render();
      }
    }

    function selectStageDot(dotIdx) {
      const current = sequence[currentStepIndex];
      const target = sequence.findIndex(
        (s) => s.stageId === current.stageId && !s.isAnnouncement && s.dotIndex === dotIdx
      );
      if (target >= 0) {
        currentStepIndex = target;
        render();
      }
    }

    function jumpToStage(stageIndex) {
      const target = sequence.findIndex((s) => s.stageIndex === stageIndex);
      if (target >= 0) {
        currentStepIndex = target;
        render();
      }
    }

    function togglePrayerAside(forceState) {
      isAsideOpen = typeof forceState === "boolean" ? forceState : !isAsideOpen;
      updateAsideVisibility();
    }

    function toggleLanguage(lang) {
      currentLang = lang;
      const ptContent = document.getElementById("prayer-content-pt");
      const laContent = document.getElementById("prayer-content-la");
      const ptBtn = document.getElementById("lang-pt-btn");
      const laBtn = document.getElementById("lang-la-btn");
      if (!ptContent || !laContent || !ptBtn || !laBtn) return;

      const activeClass =
        "px-3 py-1 rounded bg-primary text-on-primary font-label-caps uppercase tracking-wider text-[11px] transition-colors";
      const idleClass =
        "px-3 py-1 rounded text-on-surface-variant hover:text-primary font-label-caps uppercase tracking-wider text-[11px] transition-colors";

      if (lang === "la") {
        ptContent.classList.add("hidden");
        laContent.classList.remove("hidden");
        laBtn.className = activeClass;
        ptBtn.className = idleClass;
      } else {
        laContent.classList.add("hidden");
        ptContent.classList.remove("hidden");
        ptBtn.className = activeClass;
        laBtn.className = idleClass;
      }
    }

    // Atalhos de teclado contemplativos
    document.addEventListener("keydown", function (e) {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "Escape") {
        if (isCompletionOpen) {
          closeCompletionModal();
        } else if (isAsideOpen) {
          togglePrayerAside(false);
        }
        return;
      }

      if (isCompletionOpen) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        advanceBead();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevBead();
      } else if (e.key === "o" || e.key === "O") {
        togglePrayerAside();
      }
    });

    // Expõe globalmente para os handlers HTML
    window.advanceBead = advanceBead;
    window.prevBead = prevBead;
    window.selectStageDot = selectStageDot;
    window.jumpToStage = jumpToStage;
    window.togglePrayerAside = togglePrayerAside;
    window.toggleLanguage = toggleLanguage;
    window.openCompletionModal = openCompletionModal;
    window.closeCompletionModal = closeCompletionModal;
    window.restartRosary = restartRosary;

    updateAsideVisibility();
    render();
  }

  return { init, buildSequence };
})();
