# Changelog — ORANTIBUS

Todas as alterações realizadas durante a transformação do projeto inicial (*Catholic Home*) para a plataforma completa **ORANTIBUS — Sacred Editorial**, baseada nos modelos de páginas de `stitch_orantibus_plataforma_cat_lica_de_ora_o/` e nos requisitos de `docs/orantibus_requisitos.md`.

---

## [1.4.0] — 2026-12-08

### Nova Página Guiada: Hora da Graça Universal (8 de Dezembro)
- **`js/hora-da-graca-data.js`** *(adicionado)*:
  - Estruturada a sequência completa e acompanhável de 23 passos da Hora da Graça: Sinal da Cruz, Oração inicial à Conceição Imaculada de Maria, momento de Pedidos com sugestões de intenções (destacando a conversão de alguém especial), 7 Ave-Marias em honra das 7 Dores do Coração Imaculado, 3 Glórias ao Pai explicitamente intercalados com a jaculatória *"Rosa Mística, rogai por nós!"*, 5 pontos de Meditação na Paixão e Morte de Jesus, ponte para o Santo Rosário/Terço Mariano e o **Salmo 50 (51) — Miserere completo**.
- **`js/hora-da-graca-engine.js`** *(adicionado)*:
  - Motor interativo passo a passo com foco central nas orações, trilha clicável das 7 etapas, sub-contadores de contas clicáveis, relógio discreto da Hora da Graça, atalhos de teclado (`←`/`→`/`Esc`) e modal sóbrio de conclusão.
- **`pages/hora-da-graca.html`** *(adicionado)*:
  - Página dedicada no padrão editorial ORANTIBUS (sem gradientes artificiais, tipografia serifada em destaque central).
- **`index.html`** *(atualizado)*:
  - Adicionado link **Hora da Graça** na navegação principal (desktop e mobile) e cartão especial de acesso na seção **Orações Principais**.

---

## [1.3.3] — 2026-12-07

### Inserção das Imagens Definitivas — Mistérios Gloriosos
- **`img/terco/gloriosos/`** *(adicionados)*:
  - Salvas as 5 imagens definitivas dos Mistérios Gloriosos em alta qualidade (`1-ressurreicao.jpg`, `2-ascensao.jpg`, `3-pentecostes.jpg`, `4-assuncao.png` e `5-coroacao.jpg`), com remoção limpa das faixas laterais sólidas nas obras de Pentecostes e Assunção para exibição em tela cheia sem bordas.
- **`js/rosario-data.js`** *(atualizado)*:
  - Vinculada a propriedade `image` em todos os 5 Mistérios Gloriosos.

---

## [1.3.2] — 2026-12-07

### Modal Editorial de Conclusão do Santo Terço
- **`pages/terco-mariano-oracao.html`** e **`pages/terco-mariano-contemplativo.html`** *(atualizados)*:
  - Adicionado o modal `#rosary-complete-modal` seguindo rigorosamente o padrão visual dos modais do portal (cabeçalho sólido `bg-primary`, caixa de citação em `bg-surface-container` com filete dourado lateral, rodapé sólido `bg-surface-container-low`, sem gradientes).
  - Inclui opções para **Rezar Novamente**, **Outros Mistérios** e **Voltar ao Início**.
- **`js/rosario-engine.js`** *(atualizado)*:
  - Ao concluir o último passo do Terço (Sinal da Cruz final), exibe o modal de conclusão (`openCompletionModal`) em vez de reiniciar automaticamente, com suporte a `restartRosary()`, `closeCompletionModal()` e fechamento pela tecla `Esc`.

---

## [1.3.1] — 2026-12-07

### Modo Tela Cheia Imersivo nas Telas de Meditação do Terço
- **`pages/terco-mariano-oracao.html`** e **`pages/terco-mariano-contemplativo.html`** *(atualizados)*:
  - Removido o cabeçalho fixo (`<header>`) e o espaçamento superior (`pt-20`), permitindo que a arte sacra ocupe **100% da viewport** durante a oração.
  - Adicionado um botão flutuante discreto com ícone de casa (*Home*) no canto superior esquerdo (`top-4 left-4`) para retornar rapidamente à página inicial.
  - Ajustado o painel lateral expansível (`#prayer-aside`) e seu backdrop para acompanhar toda a altura da tela (`top-0`).

---

## [1.3.0] — 2026-12-04

### Bíblia Sagrada Ave Maria Interativa (Liturgia Diária)
- **`img/home/biblia-ave-maria-capa.jpg`** *(adicionado)*:
  - Salva a capa da Bíblia Sagrada Ave Maria (Edição de Estudos) com margens brancas recortadas para encadernação 3D sem bordas externas.
- **`css/style.css`** *(atualizado)*:
  - Criados os estilos completos da Bíblia interativa em 3D: estado fechado com capa de couro, bloco de folhas laterais e efeito de abertura (`rotateY`); estado aberto fiel à Bíblia Ave Maria com encadernação em couro marrom, dois fitilhos marcadores (vermelho e azul mariano), páginas duplas em papel creme com sombra côncava na dobra central, números de versículos sobrescritos, notas litúrgicas de rodapé, abas laterais recortadas e folha 3D animada para virada de página.
- **`js/liturgia-service.js`** *(atualizado)*:
  - Integrado o controlador interativo da Bíblia (`openBible`, `closeBible`, `selectBibleReading`, `nextBiblePage`, `prevBiblePage` e `buildBibleSpreads`) alimentado diretamente pelos dados reais da API Liturgia Diária v3, balanceando automaticamente cada leitura (1ª Leitura, Salmo, 2ª Leitura quando houver e Evangelho) nas páginas esquerda e direita.
- **`index.html`** *(atualizado)*:
  - Substituído o cartão estático de `#liturgia-diaria` pela Bíblia Ave Maria interativa, iniciando fechada e abrindo com transição suave ao clicar na capa ou no botão **Abrir a Bíblia**.

---

## [1.2.7] — 2026-12-02

### Inserção das Imagens Definitivas — Lote 3 (Mistérios Gozosos)
- **`img/terco/gozosos/`** *(adicionados)*:
  - Salvas as imagens dos 5 Mistérios Gozosos em qualidade original (`1-anunciacao.jpg`, `2-visitacao.jpg`, `3-nascimento.jpg`, `4-apresentacao.jpg` e `5-encontro-doutores.jpg`).
- **`js/rosario-data.js`** *(atualizado)*:
  - Vinculada a propriedade `image` nos 5 Mistérios Gozosos.
- **`pages/terco-mariano-oracao.html`**, **`pages/terco-mariano-contemplativo.html`** e **`js/rosario-engine.js`** *(atualizados)*:
  - Reativada a tag `<img id="mystery-artwork">` em tela cheia com alternância automática: exibe a obra sacra sempre que disponível e mantém o marcador descritivo apenas nos mistérios ainda pendentes.

---

## [1.2.6] — 2026-12-02

### Inserção das Imagens Definitivas — Lote 2 (Capas dos 4 Grupos de Mistérios)
- **`img/terco/capas/`** *(adicionados)*:
  - Salvas as 4 capas enviadas em qualidade original sem compressão (`misterios-gozosos.jpg`, `misterios-luminosos.jpg`, `misterios-dolorosos.jpg` e `misterios-gloriosos.jpg`).
- **`pages/terco-mariano.html`** *(atualizado)*:
  - Substituídos os 4 marcadores das capas de mistérios pelas obras definitivas com enquadramento focal personalizado (`object-[50%_45%]`, `object-[50%_20%]` e `object-[50%_25%]`) e transição suave de zoom ao passar o mouse.
- **`js/rosario-data.js`** *(atualizado)*:
  - Registrada a propriedade `coverImage` nos 4 ciclos de mistérios (`gozosos`, `luminosos`, `dolorosos` e `gloriosos`).

---

## [1.2.5] — 2026-12-02

### Ícones Sacros dos Mistérios e Limpeza Visual dos Cards
- **`pages/terco-mariano.html`** *(atualizado)*:
  - Removido o gradiente branco inferior sobre a área das imagens dos 4 grupos de mistérios, deixando o espaço das obras totalmente limpo.
  - Substituídos os marcadores `"I"` por ícones vetoriais uniformes em SVG (`text-secondary`) inspirados nos modelos fornecidos: **Estrela de Belém** (Gozosos), **Cálice e Hóstia com Cruz** (Luminosos), **Coroa de Espinhos** (Dolorosos), **Coroa Real com Cruz** (Gloriosos) e **Terço/Cruz** no banner de indicação canônica do dia.

---

## [1.2.4] — 2026-12-02

### Moldura Clássica Dourada no Hero Principal
- **`css/style.css`** *(atualizado)*:
  - Criados os estilos `.sacred-hero-frame`, `.sacred-hero-frame-cove`, `.sacred-hero-frame-inner`, `.sacred-hero-canvas`, `.sacred-corner-ornament`, `.sacred-edge-ornament-h` e `.sacred-edge-ornament-v` compondo uma moldura clássica dourada em degraus (cornija externa metálica, canal côncavo com micro-entalhe em ouro envelhecido, friso perolado interno e rebaixo escuro de galeria).
- **`index.html`** *(atualizado)*:
  - Aplicada a moldura clássica detalhada ao redor da imagem da Virgem Maria no Hero principal, expandindo pelo espaço externo (`max-w-[calc(28rem+45px)]`) sem reduzir a área útil da pintura, com 4 cantoneiras esculpidas de folhas de acanto, volutas duplas e florão interno em SVG dourado, além de palmetas discretas de acanto no centro das 4 bordas (sem ícone no topo central).

---

## [1.2.3] — 2026-12-02

### Remoção do Elemento de Conta/Usuário dos Cabeçalhos
- **`index.html`**, **`pages/terco-mariano.html`**, **`pages/terco-misericordia.html`** e **`pages/sobre.html`** *(atualizados)*:
  - Removido o elemento de avatar/ícone de usuário (`Espaço do Fiel`) do cabeçalho, mantendo o header limpo e focado na navegação e atalhos de oração, visto que a plataforma não requer login nem cadastro de usuários.

---

## [1.2.2] — 2026-12-02

### Inserção das Imagens Definitivas — Lote 1 (Página Inicial)
- **`img/home/` e `img/santos/`** *(adicionados)*:
  - Salvas as 10 imagens enviadas em qualidade original (`virgem-maria-oracao.jpg`, `nossa-senhora-terco.jpg`, `jesus-misericordioso.jpg`, `biblia-sagrada.jpg`, `sao-francisco.jpg`, `santa-teresa.jpg`, `sao-joao-paulo-ii.jpg`, `santa-teresinha.jpg`, `santo-tomas-aquino.jpg`, `santa-faustina.jpg`).
- **`index.html`** *(atualizado)*:
  - Substituídos os 10 marcadores da página inicial pelas imagens definitivas com enquadramento `object-top` para os retratos (preservando rostos e auréolas) e `object-center` para os demais quadros.
- **`pages/terco-misericordia.html`** *(atualizado)*:
  - Aplicada a imagem `../img/home/jesus-misericordioso.jpg` (`object-top`) no quadro principal da Divina Misericórdia.

---

## [1.2.1] — 2026-12-02

### Substituição das Imagens Externas por Marcadores Descritivos
- **`index.html`** *(atualizado)*:
  - Removidas todas as 10 imagens externas (`lh3.googleusercontent.com`) do Hero, cards de devoções, Galeria de Santos e Liturgia Diária, substituídas por quadros descritivos em destaque (*"Imagem da Virgem Maria em Oração"*, *"Imagem de São Francisco de Assis"*, etc.) preservando as proporções do layout.
- **`pages/terco-mariano.html`, `pages/terco-misericordia.html`, `pages/terco-mariano-oracao.html` e `pages/terco-mariano-contemplativo.html`** *(atualizados)*:
  - Substituídas todas as imagens externas por marcadores textuais indicando exatamente qual arte sacra deve ser inserida em cada espaço (mantido apenas o escudo vetorial `img/escudo-orantibus.svg` no cabeçalho).
- **`js/rosario-data.js` e `js/rosario-engine.js`** *(atualizados)*:
  - Substituídas todas as URLs externas de `coverImage` e `image` por `coverPlaceholder` e `imagePlaceholder`, atualizando dinamicamente `#mystery-artwork-label` durante o Terço Mariano (e ocultando o marcador na tela de anúncio do mistério para evitar sobreposição).

---

## [1.2.0] — 2026-12-02

### Redesign Imersivo e Fluxo Completo do Santo Terço Mariano
- **`js/rosario-data.js`** *(atualizado)*:
  - Adicionada a oração `gloriaSimples` (PT/LA) para o Glória ao Pai das contas iniciais, preservando `gloria` (Glória + Jaculatória de Fátima) para o encerramento de cada dezena.
- **`js/rosario-engine.js`** *(atualizado)*:
  - Corrigido o ponto de partida da oração: o terço agora inicia sempre no **Sinal da Cruz** (seguido por Credo, Pai-Nosso inicial, 3 Ave-Marias, Glória ao Pai, os 5 Mistérios, Salve Rainha e Sinal da Cruz final — total de 74 passos completos).
  - Inserida a etapa de **Tela de Anúncio do Mistério** (`isAnnouncement: true`) antes das contas de cada um dos 5 mistérios (*"Neste [primeiro..quinto] mistério [grupo], contemplamos: [Título]"*), ocultando a barra de contas no topo durante o anúncio e removendo completamente o texto central ao avançar para o Pai-Nosso.
  - Adicionada renderização dinâmica das bolinhas simples clicáveis no topo da imagem (`renderDots`), gerenciamento do painel lateral `<aside>` recolhido por padrão (`togglePrayerAside`) e atalhos de teclado (`←`, `→`, `O` e `Esc`).
- **`pages/terco-mariano-oracao.html` e `pages/terco-mariano-contemplativo.html`** *(redesenhados)*:
  - Removida a poluição visual (player de áudio, cards múltiplos, texto bíblico/fruto sobre a obra sacra), dando protagonismo à imagem ocupando ~90% da tela (`h-[calc(100vh-80px)]`).
  - Adicionada a pílula superior central com a oração da vez + fileira minimalista de contas circulares sobre a imagem limpa.
  - Movida a oração escrita (com alternância Português/Latim, meditação do mistério e navegação de etapas) para um `<aside>` lateral expansível que inicia fechado por padrão.

---

## [1.1.0] — 2026-12-02

### Integração Real da API Liturgia Diária v3
- **`js/shared.js`** *(atualizado)*:
  - Adicionada a função centralizada `getLiturgicalDate(dateObj)`, que extrai e formata de forma padronizada `dia`, `mes` (`getMonth() + 1` com zero à esquerda) e `ano` para consumo de APIs litúrgicas.
- **`js/liturgia-service.js`** *(adicionado)*:
  - Criado o módulo `OrantibusLiturgia` integrado ao endpoint oficial `https://liturgia.up.railway.app/v3/?dia={dia}&mes={mes}&ano={ano}`.
  - Implementado cache diário no `localStorage` (com limpeza automática de chaves de dias anteriores), timeout de segurança de 8s via `AbortController`, seleção da celebração principal (`principal: true`), higienização de símbolos decorativos vindos da API (`✠`) e formatação legível de números de versículos.
  - Renderização automática no card **Liturgia Diária** (celebração do dia, trecho de destaque do Evangelho, referência bíblica, Oração Coleta, data e cor litúrgica) e no modal **Leituras Completas da Missa** (Oração Coleta, 1ª Leitura, Salmo Responsorial com refrão, 2ª Leitura quando aplicável e Evangelho completo).
- **`index.html`** *(atualizado)*:
  - Vinculados os IDs dinâmicos (`#liturgy-summary-text`, `#liturgy-meta-label`, `#liturgy-modal-subtitle`, `#liturgy-modal-body`) mantendo o texto anterior como fallback offline seguro, carregado `js/liturgia-service.js` e inicializado `OrantibusLiturgia.initHomeLiturgia()` no `DOMContentLoaded`.

---

## [1.0.2] — 2026-11-30

### Remoção de Ícones/Símbolos Decorativos e Sinalização de Componentes de Ícone
- **Todas as páginas HTML (`index.html`, `pages/*.html`) e scripts (`js/shared.js`, `js/rosario-engine.js`)** *(atualizados)*:
  - Removidos todos os ícones inline decorativos (`material-symbols-outlined`) e símbolos ornamentais (`✦`, `❖`) que acompanhavam textos (ex.: *Sanctissimum Rosarium*, *Orações do Dia*, botões e títulos de seção), deixando apenas texto limpo.
  - Nos componentes que representam espaços dedicados a ícones (botões de ação apenas com ícone, avatares, medalhões, caixas de destaque de mistério/promessas, botão de menu mobile, botão de fechar modal, sino devocional, reiniciar e ícone central do rodapé), foi inserida a letra **`I`** maiúscula para sinalizar onde os ícones definitivos serão aplicados.

---

## [1.0.1] — 2026-11-30

### Refinamento da Identidade Visual no Cabeçalho
- **`img/escudo-orantibus.svg`** *(adicionado)*:
  - Criado escudo vetorial limpo (azul eclesiástico `#00254B` com filete e cruz latina dourada `#C6A45B`), removendo o texto redundante que vinha embutido na imagem anterior do cabeçalho.
- **`css/style.css`** *(atualizado)*:
  - Adicionadas as classes `.brand-wordmark` (fonte clássica `Cinzel` com espaçamento `0.14em`) e `.brand-subtitle` para o título **ORANTIBUS** e subtítulo **PORTAL LITÚRGICO**.
- **`index.html` e `pages/*.html`** *(atualizados)*:
  - Carregada a família tipográfica `Cinzel` via Google Fonts em todas as 6 páginas e substituída a imagem antiga do cabeçalho pelo escudo vetorial `escudo-orantibus.svg` acompanhado da tipografia sofisticada à direita.

---

## [1.0.0] — 2026-11-29

### 1. Arquitetura Base e Design System Compartilhado
- **`css/style.css`** *(substituído)*:
  - Removidos os estilos antigos de protótipo (`Bona Nova SC`, `Chakra Petch`, fundo cinza/azul/roxo).
  - Implementados estilos globais do sistema **Orantibus Sacred Editorial**: reset base, `scroll-behavior: smooth`, ocultação discreta de scrollbar, animação suave `.animate-fade-sacred` (RF-15) e componente `.orantibus-toast` para feedback discreto de ações.
- **`js/tailwind-config.js`** *(adicionado)*:
  - Centralizada a configuração completa do Tailwind CSS fiel ao `DESIGN.md` e aos modelos Stitch: paleta completa (`primary: #00254b`, `primary-container: #173b66`, `secondary: #765a18`, `secondary-container: #fed88a`, superfícies `surface` e variantes), tipografia (`EB Garamond` e `DM Sans`), escalas tipográficas (`display-hero`, `headline-lg`, `headline-md`, `headline-sm`, `quote-sacred`, `body-lg/md/sm`, `label-caps/md`), espaçamentos (`gutter`, `margin`, `space-xs` a `space-xl`) e raios de borda.
- **`js/shared.js`** *(adicionado)*:
  - Criado módulo `OrantibusShared` contendo:
    - Regra semanal centralizada de recomendação dos Mistérios do Santo Terço (`getTodayMysteryRecommendation`) — Segundas/Sábados: Gozosos; Terças/Sextas: Dolorosos; Quartas/Domingos: Gloriosos; Quintas: Luminosos.
    - Cálculo dinâmico da Hora Canônica atual (`getCanonicalHour`).
    - Sistema de menu mobile responsivo (`initMobileMenu`) presente em todas as páginas.
    - Sistema de notificações discretas em tela (`showToast`).

### 2. Base de Dados Litúrgicos e Motor do Santo Terço
- **`js/rosario-data.js`** *(adicionado)*:
  - Estruturado o catálogo completo de dados separados da interface (§7.4 dos requisitos):
    - Orações vocais completas em **Português** e **Latim (Vulgata)**: Sinal da Santa Cruz, Credo Apostólico, Pai Nosso, Ave Maria, Glória ao Pai + Jaculatória de Fátima e Salve Rainha.
    - Todos os **4 grupos de mistérios** (Gozosos, Luminosos, Dolorosos e Gloriosos) totalizando **20 mistérios individuais** com título, subtítulo, citação bíblica, referência, fruto espiritual, meditação, orientação da dezena e obra sacra.
- **`js/rosario-engine.js`** *(adicionado)*:
  - Criado motor compartilhado `OrantibusRosaryEngine` que controla a progressão litúrgica completa do Santo Terço (Sinal da Cruz → Credo → Pai Nosso e 3 Ave Marias iniciais → 5 Dezenas com Pai Nosso, 10 contas de Ave Maria interativas e Glória/Jaculatória → Salve Rainha).
  - Suporte a parâmetros de URL (`?grupo=gozosos|luminosos|dolorosos|gloriosos` e `?misterio=1..5`).
  - Sincronização em tempo real do rastreador horizontal de etapas (clicável), contador `01 / 10`, contas visuais, alternância Português/Latim, gaveta recolhível de Glória & Jaculatória, alternância entre modo completo e modo contemplativo, e áudio contemplativo sintetizado via Web Audio API.

### 3. Página Inicial (Home)
- **`index.html`** *(adicionado na raiz)*:
  - Implementação 100% fiel ao modelo `stitch_orantibus_plataforma_cat_lica_de_ora_o/orantibus_p_gina_inicial_cat_lica/code.html`:
    - Cabeçalho fixo institucional com emblema ORANTIBUS, navegação principal e menu mobile.
    - **Hero Editorial Nobre** com pintura mariana renascentista, citação de São Lucas 1, 38, botões de ação e metadados litúrgicos com Hora Canônica dinâmica.
    - **Seção Orações Principais** estritamente vertical (RF-04): card de destaque do *Santo Terço Mariano* (com indicação dinâmica do mistério do dia) acima do card do *Terço da Divina Misericórdia*.
    - **Galeria de Santos & Doutores** em grade 3 colunas com 6 santos (São Francisco de Assis, Santa Teresa de Ávila, São João Paulo II, Santa Teresinha, Santo Tomás de Aquino e Santa Faustina Kowalska) e modal acessível (mouse, teclado `Enter`/`Space` e fechamento por `Esc`/clique externo) exibindo biografia e oração tradicional.
    - **Seção Liturgia Diária / Versículo do Dia** com Bíblia aberta, citação de São Mateus 11, 28, modal funcional de *Leituras Completas da Missa* e botão *Compartilhar* (Web Share API / cópia para área de transferência com toast).
    - Rodapé institucional completo com links funcionais.
- **`pages/index.html`** *(removido)*:
  - Removido o antigo `pages/index.html` duplicado, mantendo apenas `index.html` na raiz como ponto de entrada único da aplicação.

### 4. Páginas do Santo Terço Mariano
- **`pages/terco-mariano.html`** *(adicionado)*:
  - Implementação 100% fiel ao modelo `santo_ter_o_mariano_sele_o_dos_mist_rios/code.html`:
    - Cabeçalho litúrgico *Sanctissimum Rosarium*.
    - Banner **Indicação Canônica do Dia** dinâmico conforme o dia da semana atual, com botão *Iniciar Mistério do Dia* apontando diretamente para o grupo recomendado.
    - Grade 2×2 dos 4 ciclos (Gozosos, Luminosos, Dolorosos e Gloriosos), destacando visualmente o ciclo do dia sem impedir a seleção manual de qualquer grupo.
    - **Guia Litúrgico do Santo Terço** (6 passos do método de São Domingos) e nota sobre o *Enchiridion Indulgentiarum*.
    - Citação de São João Paulo II (*Rosarium Virginis Mariae*) e rodapé corrigido com ícone `church`.
- **`pages/terco-mariano-oracao.html`** *(adicionado)*:
  - Implementação 100% fiel ao modelo `santo_ter_o_mariano_contempla_o_e_ora_o/code.html`:
    - Barra litúrgica de contexto e rastreador horizontal clicável de todas as etapas do Terço.
    - Layout 12 colunas (7 colunas de moldura sacra com monograma *AM* e comentário teológico + 5 colunas do painel interativo de contas, seletor Português/Latim, gaveta de Glória & Jaculatória, barra de áudio contemplativo e fruto espiritual).
    - Integração completa com `rosario-data.js` e `rosario-engine.js`, além de botão no cabeçalho para alternar para o *Modo Contemplativo*.
- **`pages/terco-mariano-contemplativo.html`** *(adicionado)*:
  - Implementação 100% fiel ao modelo `santo_ter_o_mariano_ora_o_contemplativa/code.html`:
    - Experiência imersiva 68% obra sacra / 32% painel de oração sereno, ribbon compacto de sequência clicável e total integração com `rosario-data.js` e `rosario-engine.js`.

### 5. Terço da Divina Misericórdia e Página Sobre
- **`pages/terco-misericordia.html`** *(adicionado)*:
  - Implementação 100% fiel ao modelo `ter_o_da_divina_miseric_rdia/code.html`:
    - Cabeçalho *Hora da Grande Misericórdia • 15h00* com citação do Diário de Santa Faustina (PJ 1541).
    - Coluna esquerda com imagem tradicional de Jesus Misericordioso, explicação dos raios e card da Hora da Misericórdia (15:00).
    - Coluna direita com sequência real completa (4 orações iniciais → 5 dezenas com *Eterno Pai* + 10x *Pela Sua dolorosa Paixão* → 3x *Deus Santo, Deus Forte* → *Ó Sangue e Água* → *Ato de Consagração*).
    - Barra de progresso visual atualizada dinamicamente em todas as etapas (preliminares, 5 dezenas e conclusão), subcontador de 10 contas, modo de meditação silenciosa (*Ocultar/Exibir Texto*), sino devocional sintetizado via Web Audio API, botão de reinício e acordeão com guia da estrutura devocional.
    - Seção *As Promessas de Nosso Senhor* (Diário 811, 687 e 300).
- **`pages/sobre.html`** *(adicionado)*:
  - Página institucional seguindo o sistema **Orantibus Sacred Editorial** e o requisito RF-11, apresentando a proposta da plataforma, seus pilares e nota de transparência institucional.

### 6. Ajustes e Correções sobre os Modelos Brutos do Stitch
- Substituídos todos os links estáticos `href="#"` por rotas reais entre todas as páginas e âncoras do portal.
- Corrigido o ícone do rodapé que aparecia como `replace_video` em três modelos brutos para `church`, padronizando todas as páginas.
- Adicionado suporte completo a navegação mobile (`#mobile-menu-toggle` e `#mobile-menu-panel`) em todas as páginas.
- Corrigida a atualização visual dos marcadores preliminares e conclusivos (`.track-bead`) na barra de progresso do Terço da Divina Misericórdia.
- Atualizado o ano do rodapé para `2026`.
