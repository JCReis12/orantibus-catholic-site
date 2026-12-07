// ORANTIBUS — Serviço de Liturgia Diária (API Liturgia Diária v3)
// Documentação: https://github.com/Dancrf/liturgia-diaria/blob/main/docs/v3/README.md

window.OrantibusLiturgia = (function () {
  const API_BASE_URL = "https://liturgia.up.railway.app/v3/";
  const CACHE_PREFIX = "orantibus_liturgia_v3_";
  const REQUEST_TIMEOUT_MS = 8000;

  function sanitizeText(str) {
    if (!str || typeof str !== "string") return "";
    return str
      .replace(/[✠✝✚†✦❖]/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function formatBiblicalText(str) {
    const cleaned = sanitizeText(str);
    if (!cleaned) return "";
    // Insere espaço sutil entre número de versículo colado à palavra (ex: "29Jesus" ou "10os" -> "10 os")
    return cleaned
      .replace(/([.!?…,;:])(\d+)/g, "$1 $2")
      .replace(/(\d+[a-z]?)([A-Za-zÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇáàâãéèêíïóôõöúç“"])/g, "$1 $2")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function extractGospelHighlight(textoEvangelho) {
    const formatted = formatBiblicalText(textoEvangelho);
    if (!formatted) return "";

    // Tenta destacar uma fala direta de Jesus entre aspas tipográficas ou normais
    const quoteMatch = formatted.match(/[“"]([^”"]{45,260})[”"]/);
    if (quoteMatch && quoteMatch[1]) {
      return `“${quoteMatch[1].trim()}”`;
    }

    // Caso contrário, extrai um trecho inicial equilibrado sem cortar palavras
    if (formatted.length <= 220) {
      return `“${formatted}”`;
    }
    const truncated = formatted.slice(0, 220).replace(/\s+\S*$/, "").replace(/[,;:\s]+$/, "");
    return `“${truncated}…”`;
  }

  function readCache(cacheKey) {
    try {
      const raw = window.localStorage.getItem(cacheKey);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function writeCache(cacheKey, payload) {
    try {
      // Remove caches de dias anteriores para manter o localStorage enxuto
      const keysToRemove = [];
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith(CACHE_PREFIX) && key !== cacheKey) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((k) => window.localStorage.removeItem(k));
      window.localStorage.setItem(cacheKey, JSON.stringify(payload));
    } catch (_) {
      // Ignora erro de quota ou navegação privada restrita
    }
  }

  function getPrincipalCelebration(apiData) {
    if (!apiData || !Array.isArray(apiData.celebracoes) || apiData.celebracoes.length === 0) {
      return null;
    }
    return apiData.celebracoes.find((c) => c.principal === true) || apiData.celebracoes[0];
  }

  function parseLiturgiaResponse(apiData) {
    const celebracao = getPrincipalCelebration(apiData);
    if (!celebracao) {
      throw new Error("Nenhuma celebração encontrada no retorno da API.");
    }

    const leituras = Array.isArray(celebracao.leituras) ? celebracao.leituras : [];
    const findByType = (tipo) => leituras.find((l) => l.tipo === tipo) || null;

    const evangelhoItem = findByType("evangelho");
    const salmoItem = findByType("salmo");
    const evangelhoOpcao =
      evangelhoItem && Array.isArray(evangelhoItem.opcoes) && evangelhoItem.opcoes[0]
        ? evangelhoItem.opcoes[0]
        : null;
    const salmoOpcao =
      salmoItem && Array.isArray(salmoItem.opcoes) && salmoItem.opcoes[0]
        ? salmoItem.opcoes[0]
        : null;

    return {
      data: sanitizeText(apiData.data || ""),
      liturgia: sanitizeText(celebracao.liturgia || ""),
      cor: sanitizeText(celebracao.cor || ""),
      oracoes: {
        coleta: sanitizeText(celebracao.oracoes && celebracao.oracoes.coleta),
        oferendas: sanitizeText(celebracao.oracoes && celebracao.oracoes.oferendas),
        comunhao: sanitizeText(celebracao.oracoes && celebracao.oracoes.comunhao)
      },
      antifonas: {
        entrada: sanitizeText(celebracao.antifonas && celebracao.antifonas.entrada),
        comunhao: sanitizeText(celebracao.antifonas && celebracao.antifonas.comunhao)
      },
      evangelho: evangelhoOpcao
        ? {
            rotulo: sanitizeText(evangelhoItem.rotulo || "Evangelho"),
            referencia: sanitizeText(evangelhoOpcao.referencia || ""),
            titulo: sanitizeText(evangelhoOpcao.titulo || "Proclamação do Evangelho"),
            texto: formatBiblicalText(evangelhoOpcao.texto || ""),
            destaque: extractGospelHighlight(evangelhoOpcao.texto || "")
          }
        : null,
      salmo: salmoOpcao
        ? {
            rotulo: sanitizeText(salmoItem.rotulo || "Salmo Responsorial"),
            referencia: sanitizeText(salmoOpcao.referencia || ""),
            refrao: sanitizeText(salmoOpcao.refrao || ""),
            texto: formatBiblicalText(salmoOpcao.texto || "")
          }
        : null,
      leituras: leituras.map((item) => {
        const opcao = Array.isArray(item.opcoes) && item.opcoes[0] ? item.opcoes[0] : {};
        return {
          ordem: item.ordem,
          tipo: item.tipo,
          rotulo: sanitizeText(item.rotulo || ""),
          referencia: sanitizeText(opcao.referencia || ""),
          titulo: sanitizeText(opcao.titulo || ""),
          refrao: sanitizeText(opcao.refrao || ""),
          texto: formatBiblicalText(opcao.texto || "")
        };
      })
    };
  }

  async function fetchLiturgia(dateObj) {
    const dateInfo =
      window.OrantibusShared && typeof window.OrantibusShared.getLiturgicalDate === "function"
        ? window.OrantibusShared.getLiturgicalDate(dateObj)
        : (function () {
            const now = dateObj || new Date();
            const dia = String(now.getDate()).padStart(2, "0");
            const mes = String(now.getMonth() + 1).padStart(2, "0");
            const ano = String(now.getFullYear());
            return { dia, mes, ano, isoKey: `${ano}-${mes}-${dia}`, formattedBR: `${dia}/${mes}/${ano}` };
          })();

    const cacheKey = `${CACHE_PREFIX}${dateInfo.isoKey}`;
    const cached = readCache(cacheKey);
    if (cached && cached.evangelho && cached.evangelho.texto) {
      return cached;
    }

    const url = `${API_BASE_URL}?dia=${encodeURIComponent(dateInfo.dia)}&mes=${encodeURIComponent(dateInfo.mes)}&ano=${encodeURIComponent(dateInfo.ano)}`;
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller
      ? setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
      : null;

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: controller ? controller.signal : undefined
      });

      if (!response.ok) {
        throw new Error(`API Liturgia Diária respondeu com status ${response.status}`);
      }

      const rawData = await response.json();
      const parsed = parseLiturgiaResponse(rawData);
      writeCache(cacheKey, parsed);
      return parsed;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  // Liturgia padrão de fallback (usada instantaneamente antes da resposta da API ou offline)
  const DEFAULT_LITURGIA_FALLBACK = {
    data: "",
    liturgia: "Liturgia Diária da Santa Igreja",
    cor: "Verde",
    oracoes: {
      coleta: "Senhor, nosso Deus, concedei-nos a graça de ouvir e meditar com coração dócil a Vossa Palavra, para que ela ilumine nossos passos na caridade e na paz. Por nosso Senhor Jesus Cristo, vosso Filho, na unidade do Espírito Santo.",
      oferendas: "Acolhei, ó Pai, as nossas preces e oferendas, e transformai o nosso coração segundo o Coração manso e humilde de Vosso Filho.",
      comunhao: "Alimentados pela Vossa Palavra e pela Vossa graça, fazei que caminhemos sempre na luz do Evangelho."
    },
    antifonas: {
      entrada: "O Senhor é a minha luz e a minha salvação; de quem terei medo?",
      comunhao: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei."
    },
    evangelho: {
      rotulo: "Evangelho",
      referencia: "Mt 11, 28-30",
      titulo: "Proclamação do Evangelho de Jesus Cristo segundo Mateus",
      texto: "Naquele tempo, disse Jesus: 28 “Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei. 29 Tomai sobre vós o meu jugo e aprendei de mim, porque sou manso e humilde de coração, e encontrareis descanso para as vossas almas. 30 Pois o meu jugo é suave e o meu fardo é leve.”",
      destaque: "“Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.”"
    },
    salmo: {
      rotulo: "Salmo Responsorial",
      referencia: "Sl 22(23)",
      refrao: "O Senhor é o pastor que me conduz; não me falta coisa alguma.",
      texto: "Pelos prados e campinas verdejantes ele me leva a descansar.\nPara as águas repousantes me encaminha, e restaura as minhas forças.\nEle me guia no caminho mais seguro, pela honra do seu nome.\nMesmo que eu passe pelo vale tenebroso, nenhum mal eu temerei.\nEstais comigo com bastão e com cajado; eles me dão a segurança!"
    },
    leituras: [
      {
        ordem: 1,
        tipo: "leitura",
        rotulo: "1ª Leitura",
        referencia: "Is 40, 28-31",
        titulo: "Leitura do Livro do Profeta Isaías",
        refrao: "",
        texto: "28 Não sabes, não ouviste dizer? O Senhor é o Deus eterno, ele criou os confins da terra; ele não se cansa nem se fatiga, e sua inteligência é insondável. 29 Ele dá força ao cansado e renova o vigor do enfraquecido. 30 Até os jovens se cansam e se fatigam, os próprios guerreiros tropeçam e caem; 31 mas os que esperam no Senhor renovam suas forças, criam asas como águias, correm sem se cansar, caminham sem jamais se fatigar."
      },
      {
        ordem: 2,
        tipo: "salmo",
        rotulo: "Salmo Responsorial",
        referencia: "Sl 22(23)",
        refrao: "O Senhor é o pastor que me conduz; não me falta coisa alguma.",
        texto: "Pelos prados e campinas verdejantes ele me leva a descansar.\nPara as águas repousantes me encaminha, e restaura as minhas forças.\nEle me guia no caminho mais seguro, pela honra do seu nome.\nMesmo que eu passe pelo vale tenebroso, nenhum mal eu temerei.\nEstais comigo com bastão e com cajado; eles me dão a segurança!"
      },
      {
        ordem: 3,
        tipo: "evangelho",
        rotulo: "Evangelho",
        referencia: "Mt 11, 28-30",
        titulo: "Proclamação do Evangelho de Jesus Cristo segundo Mateus",
        refrao: "",
        texto: "Naquele tempo, disse Jesus: 28 “Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei. 29 Tomai sobre vós o meu jugo e aprendei de mim, porque sou manso e humilde de coração, e encontrareis descanso para as vossas almas. 30 Pois o meu jugo é suave e o meu fardo é leve.”"
      }
    ]
  };

  // Estado interativo da Bíblia Ave Maria
  const bibleState = {
    liturgia: DEFAULT_LITURGIA_FALLBACK,
    spreads: [],
    currentIndex: 0,
    isOpen: false,
    isAnimating: false
  };

  function formatVersesHtml(rawText) {
    const safe = escapeHtml(rawText || "");
    if (!safe) return "";
    // Destaca números de versículos (ex.: "27 partindo", "1a ") como sobrescritos bíblicos
    return safe.replace(/(^|\s)(\d{1,3}[a-z]?)(?=\s+)/g, '$1<sup class="bible-verse-num">$2</sup>');
  }

  function splitSentencesBalanced(text) {
    const cleaned = (text || "").trim();
    if (!cleaned || cleaned.length < 340) {
      return { left: cleaned, right: "" };
    }

    const midpoint = Math.floor(cleaned.length * 0.52);
    // Procura o fim de frase mais próximo do meio do texto
    const sentenceEndRegex = /[.!?…][”"']?\s+/g;
    let bestSplit = -1;
    let bestDist = Infinity;
    let match;

    while ((match = sentenceEndRegex.exec(cleaned)) !== null) {
      const idx = match.index + match[0].length;
      const dist = Math.abs(idx - midpoint);
      if (dist < bestDist && idx > cleaned.length * 0.28 && idx < cleaned.length * 0.78) {
        bestDist = dist;
        bestSplit = idx;
      }
    }

    if (bestSplit === -1) {
      // Fallback: divide no espaço mais próximo do meio
      const spaceIdx = cleaned.indexOf(" ", midpoint);
      bestSplit = spaceIdx > 0 ? spaceIdx + 1 : midpoint;
    }

    return {
      left: cleaned.slice(0, bestSplit).trim(),
      right: cleaned.slice(bestSplit).trim()
    };
  }

  function buildBibleSpreads(liturgiaData) {
    const data = liturgiaData || DEFAULT_LITURGIA_FALLBACK;
    const leituras = Array.isArray(data.leituras) && data.leituras.length > 0
      ? data.leituras
      : DEFAULT_LITURGIA_FALLBACK.leituras;

    let leituraCount = 0;
    const basePage = 1618;

    return leituras.map((item, idx) => {
      const tipo = item.tipo || "leitura";
      let shortCode = "Lt";
      let tabLabel = item.rotulo || "Leitura";

      if (tipo === "leitura") {
        leituraCount += 1;
        shortCode = `${leituraCount}ª`;
        if (!item.rotulo) tabLabel = `${leituraCount}ª Leitura`;
      } else if (tipo === "salmo") {
        shortCode = "Sl";
        tabLabel = "Salmo";
      } else if (tipo === "evangelho") {
        shortCode = "Ev";
        tabLabel = "Evangelho";
      } else {
        shortCode = String(idx + 1);
      }

      const closingLine =
        tipo === "evangelho"
          ? "Palavra da Salvação. — Glória a vós, Senhor."
          : tipo === "leitura"
            ? "Palavra do Senhor. — Graças a Deus."
            : "";

      let leftBodyHtml = "";
      let rightBodyHtml = "";

      if (tipo === "salmo") {
        const lines = (item.texto || "")
          .split(/\n+/)
          .map((l) => l.trim())
          .filter(Boolean);
        const half = Math.ceil(lines.length / 2);
        const leftLines = lines.slice(0, half);
        const rightLines = lines.slice(half);

        const refraoHtml = item.refrao
          ? `<div class="mb-4 pl-3 border-l-2 border-secondary/60">
               <span class="font-label-caps text-[10px] text-secondary uppercase tracking-widest block mb-0.5">Refrão</span>
               <p class="font-quote-sacred text-lg sm:text-xl text-primary italic leading-snug">“${escapeHtml(item.refrao)}”</p>
             </div>`
          : "";

        leftBodyHtml = `
          ${refraoHtml}
          <div class="space-y-2.5">
            ${leftLines.map((l) => `<p class="bible-scripture-text">${formatVersesHtml(l)}</p>`).join("")}
          </div>
        `;

        rightBodyHtml = rightLines.length > 0
          ? `<div class="space-y-2.5">
               ${rightLines.map((l) => `<p class="bible-scripture-text">${formatVersesHtml(l)}</p>`).join("")}
             </div>`
          : (item.refrao
              ? `<p class="font-quote-sacred text-lg text-primary/90 italic leading-relaxed">“${escapeHtml(item.refrao)}”</p>`
              : "");
      } else {
        const parts = splitSentencesBalanced(item.texto || "");
        leftBodyHtml = `<p class="bible-scripture-text">${formatVersesHtml(parts.left)}</p>`;
        rightBodyHtml = parts.right
          ? `<p class="bible-scripture-text">${formatVersesHtml(parts.right)}</p>`
          : "";
      }

      // Nota litúrgica no rodapé direito (estilo notas de rodapé da Bíblia Ave Maria)
      let studyNoteTitle = "Oração do Dia (Coleta)";
      let studyNoteText = (data.oracoes && data.oracoes.coleta) || "";

      if (tipo === "salmo" && data.antifonas && data.antifonas.entrada) {
        studyNoteTitle = "Antífona de Entrada";
        studyNoteText = data.antifonas.entrada;
      } else if (tipo === "evangelho" && data.oracoes && (data.oracoes.comunhao || data.oracoes.oferendas)) {
        studyNoteTitle = data.oracoes.comunhao ? "Oração depois da Comunhão" : "Oração sobre as Oferendas";
        studyNoteText = data.oracoes.comunhao || data.oracoes.oferendas;
      }

      return {
        index: idx,
        tipo,
        shortCode,
        tabLabel,
        fullLabel: item.rotulo || tabLabel,
        reference: item.referencia || "",
        title: item.titulo || (tipo === "salmo" ? "Salmo Responsorial" : tabLabel),
        leftBodyHtml,
        rightBodyHtml,
        closingLine,
        studyNoteTitle,
        studyNoteText,
        pageLeft: basePage + idx * 2,
        pageRight: basePage + idx * 2 + 1
      };
    });
  }

  function renderBibleTabs() {
    const container = document.getElementById("bible-lateral-tabs");
    if (!container) return;

    container.innerHTML = bibleState.spreads
      .map((spread, idx) => {
        const isActive = bibleState.isOpen && idx === bibleState.currentIndex;
        const refText = spread.reference ? escapeHtml(spread.reference) : "Liturgia de hoje";
        return `
          <button
            type="button"
            class="bible-index-tab${isActive ? " is-active" : ""}"
            data-bible-tab="${idx}"
            aria-current="${isActive ? "page" : "false"}"
            onclick="selectBibleReading(${idx})"
          >
            <span class="bible-index-notch">${escapeHtml(spread.shortCode)}</span>
            <span class="min-w-0 flex-1">
              <span class="block font-label-md text-xs font-semibold uppercase tracking-wider truncate">${escapeHtml(spread.tabLabel)}</span>
              <span class="block font-body-sm text-[11px] opacity-75 truncate">${refText}</span>
            </span>
          </button>
        `;
      })
      .join("");
  }

  function updateToggleOpenButton() {
    const labelEl = document.getElementById("bible-toggle-open-label");
    if (labelEl) {
      labelEl.textContent = bibleState.isOpen ? "Fechar Bíblia" : "Abrir Bíblia";
    }
  }

  function renderBibleSpreadContent() {
    const spread = bibleState.spreads[bibleState.currentIndex];
    if (!spread) return;

    const data = bibleState.liturgia || DEFAULT_LITURGIA_FALLBACK;
    const total = bibleState.spreads.length;

    const leftHeaderEl = document.getElementById("bible-page-left-header");
    const rightHeaderEl = document.getElementById("bible-page-right-header");
    const leftNumEl = document.getElementById("bible-page-left-num");
    const rightNumEl = document.getElementById("bible-page-right-num");
    const leftContentEl = document.getElementById("bible-page-left-content");
    const rightContentEl = document.getElementById("bible-page-right-content");
    const progressEl = document.getElementById("bible-spread-progress");
    const prevBtn = document.getElementById("bible-btn-prev");
    const nextBtn = document.getElementById("bible-btn-next");

    if (leftHeaderEl) leftHeaderEl.textContent = data.liturgia || "Liturgia Diária";
    if (rightHeaderEl) {
      rightHeaderEl.textContent = spread.reference
        ? `${spread.fullLabel} · ${spread.reference}`
        : spread.fullLabel;
    }
    if (leftNumEl) leftNumEl.textContent = String(spread.pageLeft);
    if (rightNumEl) rightNumEl.textContent = String(spread.pageRight);

    if (leftContentEl) {
      leftContentEl.innerHTML = `
        <div class="mb-3">
          <span class="font-label-caps text-[10px] text-secondary uppercase tracking-[0.18em] block">${escapeHtml(spread.fullLabel)}${spread.reference ? ` • ${escapeHtml(spread.reference)}` : ""}</span>
          <h3 class="font-headline-md text-xl sm:text-2xl text-primary font-semibold leading-snug mt-0.5">${escapeHtml(spread.title)}</h3>
        </div>
        ${spread.leftBodyHtml}
        ${
          !spread.rightBodyHtml && spread.closingLine
            ? `<p class="font-label-caps text-[11px] text-primary uppercase tracking-widest mt-5">${escapeHtml(spread.closingLine)}</p>`
            : ""
        }
      `;
    }

    if (rightContentEl) {
      const rightMainHtml = spread.rightBodyHtml
        ? `${spread.rightBodyHtml}
           ${
             spread.closingLine
               ? `<p class="font-label-caps text-[11px] text-primary uppercase tracking-widest mt-5">${escapeHtml(spread.closingLine)}</p>`
               : ""
           }`
        : `<div class="py-2">
             <span class="font-label-caps text-[10px] text-secondary uppercase tracking-[0.18em] block mb-1.5">Meditação Litúrgica</span>
             <p class="font-quote-sacred text-lg text-primary italic leading-relaxed">“A tua palavra é lâmpada para os meus passos e luz para o meu caminho.” — Sl 118(119), 105</p>
           </div>`;

      const noteHtml = spread.studyNoteText
        ? `<div class="bible-study-note">
             <span class="font-label-caps text-[10px] text-secondary uppercase tracking-widest block mb-1">${escapeHtml(spread.studyNoteTitle)}</span>
             <p>${escapeHtml(spread.studyNoteText)}</p>
           </div>`
        : "";

      rightContentEl.innerHTML = `
        <div>${rightMainHtml}</div>
        ${noteHtml}
      `;
    }

    if (progressEl) {
      progressEl.textContent = `${bibleState.currentIndex + 1} / ${total} · ${spread.tabLabel}`;
    }

    if (prevBtn) prevBtn.disabled = bibleState.currentIndex === 0;
    if (nextBtn) nextBtn.disabled = bibleState.currentIndex >= total - 1;

    renderBibleTabs();
  }

  function openBible(initialIndex) {
    if (bibleState.isOpen || bibleState.isAnimating) return;
    bibleState.isAnimating = true;

    const closedView = document.getElementById("bible-closed-view");
    const closedBook = document.getElementById("bible-closed-book");
    const openView = document.getElementById("bible-open-view");

    if (bibleState.spreads.length === 0) {
      bibleState.spreads = buildBibleSpreads(bibleState.liturgia);
    }
    if (typeof initialIndex === "number" && initialIndex >= 0 && initialIndex < bibleState.spreads.length) {
      bibleState.currentIndex = initialIndex;
    }

    if (closedBook) {
      closedBook.classList.add("is-opening");
    }

    setTimeout(() => {
      bibleState.isOpen = true;
      renderBibleSpreadContent();
      updateToggleOpenButton();

      if (closedView) closedView.classList.add("hidden");
      if (openView) {
        openView.classList.remove("hidden");
        requestAnimationFrame(() => {
          openView.classList.add("is-visible");
        });
      }
      if (closedBook) closedBook.classList.remove("is-opening");
      bibleState.isAnimating = false;
    }, 460);
  }

  function closeBible() {
    if (!bibleState.isOpen || bibleState.isAnimating) return;
    bibleState.isAnimating = true;

    const closedView = document.getElementById("bible-closed-view");
    const openView = document.getElementById("bible-open-view");

    if (openView) {
      openView.classList.remove("is-visible");
    }

    setTimeout(() => {
      if (openView) openView.classList.add("hidden");
      if (closedView) closedView.classList.remove("hidden");
      bibleState.isOpen = false;
      bibleState.isAnimating = false;
      updateToggleOpenButton();
      renderBibleTabs();
    }, 340);
  }

  function toggleBibleOpen() {
    if (bibleState.isOpen) {
      closeBible();
    } else {
      openBible();
    }
  }

  function selectBibleReading(targetIndex) {
    const total = bibleState.spreads.length;
    if (total === 0) return;

    const clamped = Math.max(0, Math.min(targetIndex, total - 1));
    if (bibleState.isAnimating) return;

    // Se a Bíblia ainda estiver fechada, clicar em qualquer leitura lateral já a abre nessa folha!
    if (!bibleState.isOpen) {
      openBible(clamped);
      return;
    }

    if (clamped === bibleState.currentIndex) return;

    const direction = clamped > bibleState.currentIndex ? "next" : "prev";
    bibleState.isAnimating = true;

    const leaf = document.getElementById("bible-turn-leaf");
    const leftFade = document.getElementById("bible-page-left-content");
    const rightFade = document.getElementById("bible-page-right-content");

    if (leftFade) leftFade.classList.add("is-fading");
    if (rightFade) rightFade.classList.add("is-fading");

    if (leaf) {
      leaf.classList.remove("turning-next", "turning-prev");
      // Força reflow para reiniciar a animação CSS em cliques consecutivos
      void leaf.offsetWidth;
      leaf.classList.add(direction === "next" ? "turning-next" : "turning-prev");
    }

    setTimeout(() => {
      bibleState.currentIndex = clamped;
      renderBibleSpreadContent();
      if (leftFade) leftFade.classList.remove("is-fading");
      if (rightFade) rightFade.classList.remove("is-fading");
    }, 240);

    setTimeout(() => {
      if (leaf) leaf.classList.remove("turning-next", "turning-prev");
      bibleState.isAnimating = false;
    }, 640);
  }

  function nextBiblePage() {
    if (!bibleState.isOpen) {
      openBible();
      return;
    }
    if (bibleState.currentIndex < bibleState.spreads.length - 1) {
      selectBibleReading(bibleState.currentIndex + 1);
    }
  }

  function prevBiblePage() {
    if (!bibleState.isOpen) return;
    if (bibleState.currentIndex > 0) {
      selectBibleReading(bibleState.currentIndex - 1);
    }
  }

  function renderHomeLiturgia(liturgiaData) {
    if (!liturgiaData) return;

    bibleState.liturgia = liturgiaData;
    bibleState.spreads = buildBibleSpreads(liturgiaData);
    if (bibleState.currentIndex >= bibleState.spreads.length) {
      bibleState.currentIndex = 0;
    }

    const dateLabelEl = document.getElementById("liturgy-date-label");
    const verseTextEl = document.getElementById("daily-verse-text");
    const verseRefEl = document.getElementById("daily-verse-ref");
    const summaryEl = document.getElementById("liturgy-summary-text");
    const metaLabelEl = document.getElementById("liturgy-meta-label");
    const openDateBadgeEl = document.getElementById("bible-open-meta");

    if (dateLabelEl && liturgiaData.liturgia) {
      dateLabelEl.textContent = liturgiaData.liturgia;
    }

    if (liturgiaData.evangelho) {
      if (verseTextEl && liturgiaData.evangelho.destaque) {
        verseTextEl.textContent = liturgiaData.evangelho.destaque;
      }
      if (verseRefEl) {
        const refSuffix = liturgiaData.evangelho.referencia
          ? ` (${liturgiaData.evangelho.referencia})`
          : "";
        verseRefEl.textContent = `— ${liturgiaData.evangelho.titulo || "Evangelho"}${refSuffix}`;
      }
    }

    if (summaryEl) {
      const coletaOuAntifona = liturgiaData.oracoes.coleta || liturgiaData.antifonas.entrada;
      if (coletaOuAntifona) {
        summaryEl.textContent = coletaOuAntifona;
      }
    }

    const metaParts = [];
    if (liturgiaData.data) metaParts.push(liturgiaData.data);
    if (liturgiaData.cor) metaParts.push(`Cor Litúrgica: ${liturgiaData.cor}`);
    const metaText = metaParts.join(" · ");

    if (metaLabelEl && metaText) {
      metaLabelEl.textContent = metaText;
    }
    if (openDateBadgeEl && metaText) {
      openDateBadgeEl.textContent = metaText;
    }

    // Atualiza o conteúdo interno da Bíblia Ave Maria (aberta ou pronta para abrir)
    renderBibleSpreadContent();

    // Atualiza também o Modal de Leituras Completas (caso ainda exista)
    const modalSubtitleEl = document.getElementById("liturgy-modal-subtitle");
    const modalTitleEl = document.getElementById("liturgy-modal-title");
    const modalBodyEl = document.getElementById("liturgy-modal-body");

    if (modalSubtitleEl) {
      const subParts = ["Liturgia da Palavra"];
      if (liturgiaData.data) subParts.push(liturgiaData.data);
      if (liturgiaData.cor) subParts.push(`Cor ${liturgiaData.cor}`);
      modalSubtitleEl.textContent = subParts.join(" · ");
    }

    if (modalTitleEl && liturgiaData.liturgia) {
      modalTitleEl.textContent = liturgiaData.liturgia;
    }

    if (modalBodyEl && Array.isArray(liturgiaData.leituras) && liturgiaData.leituras.length > 0) {
      const blocks = [];

      if (liturgiaData.oracoes.coleta) {
        blocks.push(`
          <div class="p-space-md bg-surface-container-low rounded-DEFAULT border border-outline-variant/20">
            <span class="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-1">Oração do Dia (Coleta)</span>
            <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">${escapeHtml(liturgiaData.oracoes.coleta)}</p>
          </div>
        `);
      }

      liturgiaData.leituras.forEach((leitura) => {
        const refLabel = leitura.referencia ? ` (${escapeHtml(leitura.referencia)})` : "";
        const headerLabel = `${escapeHtml(leitura.rotulo || "Leitura")}${refLabel}`;

        if (leitura.tipo === "salmo") {
          const stanzas = (leitura.texto || "")
            .split(/\n+/)
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => `<p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">${escapeHtml(line)}</p>`)
            .join("");

          blocks.push(`
            <div class="p-space-md bg-surface-container rounded-DEFAULT space-y-space-xs">
              <span class="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">${headerLabel}</span>
              ${
                leitura.refrao
                  ? `<p class="font-quote-sacred text-quote-sacred text-primary italic">“${escapeHtml(leitura.refrao)}”</p>`
                  : ""
              }
              <div class="space-y-2 pt-1">${stanzas}</div>
            </div>
          `);
          return;
        }

        const isEvangelho = leitura.tipo === "evangelho";
        const closingLine = isEvangelho
          ? "Palavra da Salvação. — Glória a vós, Senhor."
          : leitura.tipo === "leitura"
            ? "Palavra do Senhor. — Graças a Deus."
            : "";

        blocks.push(`
          <div class="space-y-space-xs">
            <span class="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">${headerLabel}</span>
            ${
              leitura.titulo
                ? `<p class="font-label-md text-label-md text-primary font-semibold">${escapeHtml(leitura.titulo)}</p>`
                : ""
            }
            <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">${escapeHtml(leitura.texto)}</p>
            ${
              closingLine
                ? `<p class="font-label-caps text-label-caps text-primary uppercase tracking-widest pt-1">${closingLine}</p>`
                : ""
            }
          </div>
        `);
      });

      modalBodyEl.innerHTML = blocks.join("");
    }
  }

  function getShareText() {
    const data = bibleState.liturgia || DEFAULT_LITURGIA_FALLBACK;
    const ev = data.evangelho;
    if (ev && ev.destaque) {
      const ref = ev.referencia ? ` (${ev.referencia})` : "";
      return `${ev.destaque} — ${ev.titulo || "Evangelho"}${ref} — ORANTIBUS`;
    }
    return `${data.liturgia || "Liturgia Diária"} — ORANTIBUS`;
  }

  async function initHomeLiturgia() {
    const section = document.getElementById("liturgia-diaria");
    if (!section) return null;

    // Prepara a Bíblia imediatamente com fallback enquanto a API responde
    bibleState.spreads = buildBibleSpreads(bibleState.liturgia);
    renderBibleSpreadContent();
    updateToggleOpenButton();

    // Expor atalhos globais para os botões da Bíblia
    window.openBible = openBible;
    window.closeBible = closeBible;
    window.toggleBibleOpen = toggleBibleOpen;
    window.selectBibleReading = selectBibleReading;
    window.nextBiblePage = nextBiblePage;
    window.prevBiblePage = prevBiblePage;

    try {
      const liturgiaData = await fetchLiturgia();
      renderHomeLiturgia(liturgiaData);
      return liturgiaData;
    } catch (err) {
      console.warn("[ORANTIBUS] Não foi possível carregar a Liturgia Diária da API; mantendo texto padrão.", err);
      return null;
    }
  }

  return {
    fetchLiturgia,
    parseLiturgiaResponse,
    renderHomeLiturgia,
    initHomeLiturgia,
    openBible,
    closeBible,
    toggleBibleOpen,
    selectBibleReading,
    nextBiblePage,
    prevBiblePage,
    buildBibleSpreads,
    getShareText
  };
})();
