// ORANTIBUS — Motor interativo guiado da Hora da Graça Universal
// Foco central nas orações, com navegação passo a passo, trilha de etapas e modal de conclusão.

window.OrantibusHoraGracaEngine = (function () {
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function updateClockBadge() {
    const clockEl = document.getElementById("hg-clock-status");
    if (!clockEl) return;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const isDec8 = now.getDate() === 8 && now.getMonth() === 11;
    const isGraceHour = now.getHours() === 12;

    if (isDec8 && isGraceHour) {
      clockEl.textContent = `Hora da Graça em andamento · ${hh}:${mm}`;
    } else if (isDec8) {
      clockEl.textContent = `8 de Dezembro · Agora: ${hh}:${mm} (12h às 13h)`;
    } else {
      clockEl.textContent = `Guia da Hora da Graça · ${hh}:${mm}`;
    }
  }

  function init() {
    if (!window.OrantibusHoraGracaData) return;

    const stages = window.OrantibusHoraGracaData.STAGES;
    const steps = window.OrantibusHoraGracaData.buildSteps();

    let currentIndex = 0;
    let isCompletionOpen = false;

    function renderStageNav(activeStageIndex) {
      const navEl = document.getElementById("hg-stage-nav");
      if (!navEl) return;

      navEl.innerHTML = stages
        .map((st, idx) => {
          const isCurrent = idx === activeStageIndex;
          const isDone = idx < activeStageIndex;
          const baseCls =
            "px-3 py-1.5 rounded-DEFAULT font-label-md text-xs transition-colors whitespace-nowrap border ";
          const stateCls = isCurrent
            ? "bg-primary text-on-primary border-primary font-semibold"
            : isDone
              ? "bg-surface-container text-primary border-secondary/30 hover:bg-surface-container-high"
              : "bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:text-primary hover:bg-surface-container-low";

          return `<button type="button" class="${baseCls}${stateCls}" onclick="jumpToHoraGracaStage(${idx})" aria-current="${isCurrent ? "step" : "false"}">${escapeHtml(st.label)}</button>`;
        })
        .join("");
    }

    function renderSubProgress(step) {
      const container = document.getElementById("hg-sub-progress");
      if (!container) return;

      if (!step.subProgress) {
        container.classList.add("hidden");
        container.innerHTML = "";
        return;
      }

      container.classList.remove("hidden");
      const { current, total, label } = step.subProgress;

      // Encontra o primeiro índice desta etapa para permitir clicar diretamente em cada conta
      const stageFirstIndex = steps.findIndex((s) => s.stageId === step.stageId);
      const dotsHtml = Array.from({ length: total })
        .map((_, idx) => {
          const targetStep = stageFirstIndex + idx;
          let dotCls = "w-2.5 h-2.5 rounded-full transition-all ";
          if (idx < current) {
            dotCls += "bg-secondary hover:scale-125";
          } else if (idx === current) {
            dotCls += "w-3.5 h-3.5 bg-primary ring-2 ring-secondary/50";
          } else {
            dotCls += "bg-surface-variant hover:bg-secondary/60 hover:scale-125";
          }
          return `<button type="button" class="${dotCls}" onclick="goToHoraGracaStep(${targetStep})" aria-label="Ir para item ${idx + 1} de ${total}" title="Item ${idx + 1} de ${total}"></button>`;
        })
        .join("");

      container.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-surface-container">
          <span class="font-label-caps text-[11px] uppercase tracking-widest text-secondary">${escapeHtml(label)} · ${current + 1} de ${total}</span>
          <div class="flex items-center gap-2">${dotsHtml}</div>
        </div>
      `;
    }

    function buildCenterBodyHtml(step) {
      if (step.type === "intentions") {
        const itemsHtml = (step.suggestions || [])
          .map((item) => {
            const boxCls = item.destaque
              ? "p-4 sm:p-5 rounded-DEFAULT bg-surface-container border-l-2 border-primary"
              : "p-4 rounded-DEFAULT bg-surface-container-low border border-surface-container";
            const badgeHtml = item.destaque
              ? `<span class="inline-block mb-1.5 px-2 py-0.5 bg-primary text-on-primary font-label-caps text-[10px] uppercase tracking-widest rounded-DEFAULT">Pedido Principal</span>`
              : "";
            return `
              <div class="${boxCls}">
                ${badgeHtml}
                <h3 class="font-headline-sm text-lg text-primary font-semibold mb-1">${escapeHtml(item.titulo)}</h3>
                <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">${escapeHtml(item.texto)}</p>
              </div>
            `;
          })
          .join("");

        return `
          <div class="space-y-5">
            <div class="space-y-3">
              ${itemsHtml}
            </div>
            <div class="p-5 sm:p-6 bg-surface-container rounded-DEFAULT border-l-2 border-secondary">
              <span class="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mb-2">${escapeHtml(step.prayerTitle)}</span>
              <p class="font-quote-sacred text-xl sm:text-2xl text-primary italic leading-relaxed">${escapeHtml(step.prayerText)}</p>
            </div>
          </div>
        `;
      }

      if (step.type === "jaculatory") {
        return `
          <div class="p-6 sm:p-10 bg-surface-container rounded-DEFAULT border-l-2 border-secondary text-center">
            <span class="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mb-3">${escapeHtml(step.prayerTitle)}</span>
            <p class="font-headline-lg text-2xl sm:text-4xl text-primary italic leading-snug">${escapeHtml(step.prayerText)}</p>
          </div>
        `;
      }

      if (step.type === "meditation") {
        return `
          <div class="space-y-5">
            <div class="p-5 sm:p-6 bg-surface-container rounded-DEFAULT border-l-2 border-secondary">
              <span class="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mb-1.5">${escapeHtml(step.scriptureRef)}</span>
              <p class="font-quote-sacred text-xl sm:text-2xl text-primary italic leading-relaxed">${escapeHtml(step.scriptureQuote)}</p>
            </div>
            <p class="font-body-lg text-base sm:text-lg text-on-surface-variant leading-relaxed">${escapeHtml(step.reflectionText)}</p>
            <div class="p-4 sm:p-5 bg-surface-container-low rounded-DEFAULT border border-surface-container">
              <span class="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mb-1">${escapeHtml(step.prayerTitle)}</span>
              <p class="font-quote-sacred text-lg sm:text-xl text-primary italic leading-relaxed">“${escapeHtml(step.prayerText)}”</p>
            </div>
          </div>
        `;
      }

      if (step.type === "rosary-bridge") {
        return `
          <div class="space-y-5">
            <div class="p-5 sm:p-6 bg-surface-container rounded-DEFAULT border-l-2 border-secondary">
              <span class="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mb-2">${escapeHtml(step.prayerTitle)}</span>
              <p class="font-quote-sacred text-xl sm:text-2xl text-primary italic leading-relaxed">${escapeHtml(step.prayerText)}</p>
            </div>
            <div class="p-5 bg-surface-container-low rounded-DEFAULT border border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span class="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mb-1">Acompanhar o Terço aqui no portal</span>
                <p class="font-body-sm text-on-surface-variant">Abre em uma nova aba para você não perder o seu progresso na Hora da Graça.</p>
              </div>
              <div class="flex flex-wrap items-center gap-2 shrink-0">
                <a class="inline-flex items-center justify-center px-4 py-2.5 bg-primary hover:bg-primary-container text-on-primary font-label-md text-xs font-semibold rounded-DEFAULT shadow-sm transition-colors" href="terco-mariano-oracao.html" rel="noopener" target="_blank">
                  Abrir Terço do Dia
                </a>
                <a class="inline-flex items-center justify-center px-4 py-2.5 bg-surface-container-lowest hover:bg-surface-container text-primary border border-outline-variant/40 font-label-md text-xs font-semibold rounded-DEFAULT transition-colors" href="terco-mariano.html" rel="noopener" target="_blank">
                  Escolher Mistérios
                </a>
              </div>
            </div>
          </div>
        `;
      }

      if (step.type === "narrative") {
        const blocksHtml = (step.narrativeBlocks || [])
          .map((b) => {
            if (b.tipo === "fala") {
              return `<p class="font-quote-sacred text-lg sm:text-xl text-primary italic leading-relaxed pl-4 border-l-2 border-secondary/70">${escapeHtml(b.texto)}</p>`;
            }
            return `<p class="font-body-md text-base text-on-surface-variant leading-relaxed">${escapeHtml(b.texto)}</p>`;
          })
          .join("");

        return `
          <div class="p-5 sm:p-8 bg-surface-container rounded-DEFAULT border border-surface-container space-y-4">
            <span class="font-label-caps text-[11px] uppercase tracking-widest text-secondary block">Montichiari · 08 de Dezembro de 1941</span>
            ${blocksHtml}
          </div>
        `;
      }

      if (step.type === "psalm50") {
        const versiculosHtml = (step.salmoVersiculos || [])
          .map(
            (v) =>
              `<p class="font-quote-sacred text-lg sm:text-xl text-primary leading-relaxed"><sup class="font-label-md text-xs font-bold text-secondary mr-1.5">${escapeHtml(v.num)}</sup>${escapeHtml(v.texto)}</p>`
          )
          .join("");

        return `
          <div class="space-y-5">
            <div class="p-5 sm:p-7 bg-surface-container rounded-DEFAULT border-l-2 border-secondary space-y-3">
              <span class="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mb-2">Salmo 50 (51) — Bíblia Ave Maria</span>
              ${versiculosHtml}
            </div>
            <div class="p-4 sm:p-5 bg-surface-container-low rounded-DEFAULT border border-surface-container">
              <span class="font-label-caps text-[10px] uppercase tracking-widest text-secondary block mb-1">${escapeHtml(step.prayerTitle)}</span>
              <p class="font-quote-sacred text-lg sm:text-xl text-primary italic leading-relaxed">${escapeHtml(step.prayerText)}</p>
            </div>
          </div>
        `;
      }

      // Tipo padrão: "prayer" (foco total no texto da oração)
      return `
        <div class="p-6 sm:p-8 bg-surface-container rounded-DEFAULT border-l-2 border-secondary">
          <span class="font-label-caps text-[11px] uppercase tracking-widest text-secondary block mb-2.5">${escapeHtml(step.prayerTitle)}</span>
          <p class="font-quote-sacred text-xl sm:text-2xl lg:text-[26px] text-primary leading-relaxed">${escapeHtml(step.prayerText)}</p>
        </div>
      `;
    }

    function render() {
      const step = steps[currentIndex];
      if (!step) return;

      const badgeEl = document.getElementById("hg-step-badge");
      const titleEl = document.getElementById("hg-step-title");
      const guidanceEl = document.getElementById("hg-step-guidance");
      const bodyEl = document.getElementById("hg-step-body");
      const counterEl = document.getElementById("hg-step-counter");
      const progressBarEl = document.getElementById("hg-progress-bar");
      const prevBtn = document.getElementById("hg-btn-prev");
      const nextLabelEl = document.getElementById("hg-btn-next-label");

      if (badgeEl) badgeEl.textContent = step.badge;
      if (titleEl) titleEl.textContent = step.title;
      if (guidanceEl) guidanceEl.textContent = step.guidance;
      if (bodyEl) {
        bodyEl.innerHTML = buildCenterBodyHtml(step);
      }

      if (counterEl) {
        counterEl.textContent = `Passo ${currentIndex + 1} de ${steps.length}`;
      }
      if (progressBarEl) {
        const pct = Math.round(((currentIndex + 1) / steps.length) * 100);
        progressBarEl.style.width = `${pct}%`;
      }
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextLabelEl) nextLabelEl.textContent = step.nextLabel || "Avançar";

      renderSubProgress(step);
      renderStageNav(step.stageIndex);
    }

    function openCompletionModal() {
      const modal = document.getElementById("hg-complete-modal");
      if (!modal) return;
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      isCompletionOpen = true;
    }

    function closeCompletionModal() {
      const modal = document.getElementById("hg-complete-modal");
      if (!modal) return;
      modal.classList.remove("flex");
      modal.classList.add("hidden");
      isCompletionOpen = false;
    }

    function restartHoraGraca() {
      closeCompletionModal();
      currentIndex = 0;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function nextStep() {
      if (currentIndex < steps.length - 1) {
        currentIndex++;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        openCompletionModal();
      }
    }

    function prevStep() {
      if (currentIndex > 0) {
        currentIndex--;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    function goToStep(idx) {
      if (idx >= 0 && idx < steps.length) {
        currentIndex = idx;
        render();
      }
    }

    function jumpToStage(stageIndex) {
      const target = steps.findIndex((s) => s.stageIndex === stageIndex);
      if (target >= 0) {
        currentIndex = target;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    document.addEventListener("keydown", function (e) {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "Escape" && isCompletionOpen) {
        closeCompletionModal();
        return;
      }
      if (isCompletionOpen) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextStep();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevStep();
      }
    });

    // Expor handlers globais
    window.nextHoraGracaStep = nextStep;
    window.prevHoraGracaStep = prevStep;
    window.goToHoraGracaStep = goToStep;
    window.jumpToHoraGracaStage = jumpToStage;
    window.openHoraGracaCompletion = openCompletionModal;
    window.closeHoraGracaCompletion = closeCompletionModal;
    window.restartHoraGraca = restartHoraGraca;

    updateClockBadge();
    setInterval(updateClockBadge, 30000);
    render();
  }

  return {
    init
  };
})();
