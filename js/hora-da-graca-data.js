// ORANTIBUS — Dados completos e sequência guiada da Hora da Graça Universal (8 de Dezembro, 12h às 13h)
// Todas as orações intercaladas de forma explícita e acompanhável para iniciantes e devotos.

window.OrantibusHoraGracaData = (function () {
  const AVE_MARIA =
    "Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.";

  const GLORIA_AO_PAI =
    "Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.";

  const JACULATORIA_ROSA_MISTICA = "“Rosa Mística, rogai por nós!”";

  const SETE_DORES = [
    {
      numero: 1,
      titulo: "1ª Dor — A Profecia do Velho Simeão",
      contexto: "“Uma espada de dor traspassará a tua própria alma” (Lc 2, 35). Ofereçamos esta primeira Ave-Maria pela docilidade à vontade de Deus."
    },
    {
      numero: 2,
      titulo: "2ª Dor — A Fuga para o Egito",
      contexto: "Maria e José fogem na noite para proteger o Menino Jesus da perseguição de Herodes (Mt 2, 13-15). Rezemos pelas famílias que enfrentam provações."
    },
    {
      numero: 3,
      titulo: "3ª Dor — A Perda de Jesus no Templo",
      contexto: "Durante três dias, Maria buscou com angústia o seu Filho em Jerusalém (Lc 2, 41-50). Rezemos pelos que se afastaram de Deus."
    },
    {
      numero: 4,
      titulo: "4ª Dor — O Encontro com Jesus no Caminho do Calvário",
      contexto: "Mãe e Filho se olham em silêncio na subida dolorosa da Cruz. Rezemos por todos os que carregam cruzes pesadas hoje."
    },
    {
      numero: 5,
      titulo: "5ª Dor — A Crucificação e Morte de Jesus",
      contexto: "De pé junto à Cruz, Maria une seu coração ao sacrifício redentor de Cristo (Jo 19, 25-30). Rezemos pela salvação das almas."
    },
    {
      numero: 6,
      titulo: "6ª Dor — Jesus Descido da Cruz nos Braços de Maria",
      contexto: "A Mãe acolhe em seu colo o corpo ferido do Salvador. Rezemos pelos que choram a perda de entes queridos."
    },
    {
      numero: 7,
      titulo: "7ª Dor — O Sepultamento de Jesus",
      contexto: "No silêncio do sepulcro, Maria conserva viva a fé na Ressurreição. Rezemos para perseverarmos na esperança."
    }
  ];

  const MEDITACAO_PAIXAO = [
    {
      titulo: "1. Agonia no Horto das Oliveiras",
      referencia: "São Lucas 22, 42-44",
      versiculo: "“Pai, se queres, afasta de mim este cálice; contudo, não se faça a minha vontade, mas a tua.”",
      reflexao: "No silêncio do Getsêmani, Jesus assume o peso de todos os pecados da humanidade e sua sangue por amor a nós. Permaneçamos em vigília com Ele, entregando ao Pai nossas angústias e temores.",
      jaculatoria: "Jesus manso e humilde de coração, fazei o nosso coração semelhante ao Vosso."
    },
    {
      titulo: "2. Flagelação e Coroação de Espinhos",
      referencia: "Isaías 53, 5",
      versiculo: "“Ele foi ferido por causa das nossas rebeldias, esmagado por nossos pecados; pelas suas chagas fomos curados.”",
      reflexao: "O Rei do Universo aceita ser humilhado, açoitado e coroado de espinhos sem proferir uma queixa. Contemplemos Seu silêncio paciente e peçamos a cura de nossas feridas interiores.",
      jaculatoria: "Pelas Vossas santas chagas, Senhor, tende misericórdia de nós."
    },
    {
      titulo: "3. O Caminho do Calvário",
      referencia: "São João 19, 17",
      versiculo: "“Carregando a sua própria cruz, ele saiu para o lugar chamado Calvário.”",
      reflexao: "Com o corpo exausto, Cristo abraça o madeiro da nossa redenção. Cada passo Seu pelas ruas de Jerusalém nos ensina que nenhuma dor unida a Ele é em vão.",
      jaculatoria: "Nós Vos adoramos, ó Cristo, e Vos bendizemos, porque pela Vossa Santa Cruz remistes o mundo."
    },
    {
      titulo: "4. A Crucificação e as Palavras na Cruz",
      referencia: "São João 19, 26-27",
      versiculo: "“Mulher, eis aí o teu filho... Eis aí a tua mãe!”",
      reflexao: "Do alto da Cruz, Jesus perdoa os que O ferem e nos entrega Sua própria Mãe por testamento de amor. Maria nos recebe como filhos junto ao lenho da salvação.",
      jaculatoria: "Ó Maria, Mãe das Dores, ensina-nos a permanecer fiéis aos pés da Cruz."
    },
    {
      titulo: "5. A Morte Redentora de Jesus",
      referencia: "São João 19, 30",
      versiculo: "“Tudo está consumado. E, inclinando a cabeça, entregou o espírito.”",
      reflexao: "O Coração de Jesus é aberto pela lança, jorrando Sangue e Água — fonte inesgotável de graça e misericórdia para o mundo inteiro. Adoremos em silêncio o Amor que Se entregou até o fim.",
      jaculatoria: "Ó Sangue e Água que jorrastes do Coração de Jesus como fonte de misericórdia para nós, eu confio em Vós."
    }
  ];

  const SUGESTOES_PEDIDOS = [
    {
      destaque: true,
      titulo: "Pela conversão de alguém em especial",
      texto: "Apresente a Nossa Senhora o nome daquela pessoa querida (familiar, amigo ou alguém afastado da fé) pedindo que o Coração Imaculado alcance para ela a graça da conversão."
    },
    {
      destaque: false,
      titulo: "Pela conversão dos pecadores no mundo inteiro",
      texto: "Una seu pedido ao grande apelo de Nossa Senhora na Hora da Graça pela salvação das almas e pela reconciliação com Deus."
    },
    {
      destaque: false,
      titulo: "Pela sua família e pelo seu lar",
      texto: "Peça paz, união, proteção espiritual, saúde e discernimento para cada pessoa da sua casa."
    },
    {
      destaque: false,
      titulo: "Pelas graças espirituais e temporais",
      texto: "Entregue suas necessidades concretas, trabalho, enfermos, vocações e as intenções da Santa Igreja."
    }
  ];

  const SALMO_50_VERSICULOS = [
    { num: 3, texto: "Tende piedade de mim, Senhor, segundo a vossa bondade. E conforme a imensidade de vossa misericórdia, apagai a minha iniquidade." },
    { num: 4, texto: "Lavai-me totalmente de minha falta, e purificai-me de meu pecado." },
    { num: 5, texto: "Eu reconheço a minha iniquidade, diante de mim está sempre o meu pecado." },
    { num: 6, texto: "Só contra vós pequei, o que é mau fiz diante de vós. Vossa sentença assim se manifesta justa, e reto o vosso julgamento." },
    { num: 7, texto: "Eis que nasci na culpa, minha mãe concebeu-me no pecado." },
    { num: 8, texto: "Não obstante, amais a sinceridade de coração. Infundi-me, pois, a sabedoria no mais íntimo de mim." },
    { num: 9, texto: "Aspergi-me com um ramo de hissope e ficarei puro. Lavai-me e me tornarei mais branco do que a neve." },
    { num: 10, texto: "Fazei-me ouvir uma palavra de gozo e de alegria, para que exultem os ossos que triturastes." },
    { num: 11, texto: "Dos meus pecados desviai os olhos, e minhas culpas todas apagai." },
    { num: 12, texto: "Ó meu Deus, criai em mim um coração que seja puro, dai-me de novo um espírito decidido." },
    { num: 13, texto: "Não me rejeiteis longe de vossa face, não me priveis de vosso santo espírito." },
    { num: 14, texto: "Dai-me de novo a alegria de vossa salvação, e confirmai-me com um espírito generoso." },
    { num: 15, texto: "Ensinarei vosso caminho aos pecadores, e para vós se voltarão os transviados." },
    { num: 16, texto: "Livrai-me da pena de morte, ó Deus, Deus de minha salvação, e minha língua exaltará a vossa misericórdia." },
    { num: 17, texto: "Senhor, abri meus lábios, a fim de que minha boca anuncie os vossos louvores." },
    { num: 18, texto: "Vós não vos aplacais com sacrifícios rituais; e se eu vos ofertasse um sacrifício, não o aceitaríeis." },
    { num: 19, texto: "Meu sacrifício, ó Senhor, é um espírito contrito, um coração arrependido e humilhado, ó Deus, que não haveis de desprezar." },
    { num: 20, texto: "Senhor, pela vossa bondade, tratai Sião com benevolência, reconstruí os muros de Jerusalém." },
    { num: 21, texto: "Então aceitareis os sacrifícios prescritos, as oferendas e os holocaustos; e sobre vosso altar vítimas vos serão oferecidas." }
  ];

  const NARRATIVA_MONTICHIARI = [
    {
      tipo: "narracao",
      texto: "Na sétima aparição de Nossa Senhora em Montichiari (Montes Claros) – Itália, em 08/12/1941, irmã Pierina sente dificuldade de chegar ao local da aparição devido à multidão de pessoas. Ao chegar, começa a rezar o Rosário. Em dado momento, exclama:"
    },
    {
      tipo: "fala",
      texto: "– “Oh! A Senhora!”"
    },
    {
      tipo: "narracao",
      texto: "Nossa Senhora, sorrindo, diz-lhe:"
    },
    {
      tipo: "fala",
      texto: "“Eu sou a Imaculada Conceição, sou a Mãe da graça, Mãe do Divino Filho, Jesus Cristo. Quero que, ao meio dia de cada 08 de dezembro, seja celebrada a hora de ação de graças para todo o mundo. Mediante esta devoção, alcançar-se-ão graças para a alma e para o corpo."
    },
    {
      tipo: "fala",
      texto: "Nosso Senhor, meu Divino Filho, concederá sua misericórdia, contando que os bons não deixam de orar pelos irmãos pecadores. É preciso informar rapidamente ao Supremo pastor da Igreja Católica, o Papa Pio XII, o meu desejo de que esta hora de graça seja conhecida e estendida por todo o mundo."
    },
    {
      tipo: "fala",
      texto: "Quem não puder ir à Igreja, que reze em sua casa, ao meio-dia, e obterá as minhas graças, e se alguém vier orar com lágrimas de arrependimento sobre estas lajes, encontrará uma escada certa para ir ao Céu, junto com a proteção do meu Coração materno”."
    },
    {
      tipo: "fala",
      texto: "“Vede este coração que ama tanto os homens, enquanto a maioria deles o injuria”."
    },
    {
      tipo: "fala",
      texto: "“Se todos, bons e maus, reunirem-se em oração, obterão deste coração misericórdia e paz. Os bons acabam de obter, pela minha intercessão, a misericórdia do Senhor, que teve um grande castigo”."
    }
  ];

  // Etapas principais exibidas na trilha de navegação
  const STAGES = [
    { id: "abertura", label: "1. Abertura", shortLabel: "Abertura" },
    { id: "pedidos", label: "2. Pedidos", shortLabel: "Pedidos" },
    { id: "salmo-50", label: "3. Salmo 50", shortLabel: "Salmo 50" },
    { id: "sete-ave-marias", label: "4. 7 Ave-Marias", shortLabel: "7 Ave-Marias" },
    { id: "tres-glorias", label: "5. 3 Glórias & Jaculatória", shortLabel: "3 Glórias" },
    { id: "aparicao", label: "6. Aparição", shortLabel: "Aparição" },
    { id: "paixao", label: "7. Meditação da Paixão", shortLabel: "Paixão" },
    { id: "rosario", label: "8. Santo Rosário", shortLabel: "Rosário" }
  ];

  function buildSteps() {
    const steps = [];

    // 1. Boas-vindas e Sinal da Cruz
    steps.push({
      stageId: "abertura",
      stageIndex: 0,
      badge: "Preparação · 8 de Dezembro (12h às 13h)",
      title: "Sinal da Santa Cruz e Recolhimento",
      guidance:
        "A Hora da Graça Universal é celebrada no dia 8 de dezembro, Solenidade da Imaculada Conceição, das 12h às 13h. Coloque-se em ambiente de silêncio, respire serenamente e inicie fazendo o Sinal da Cruz.",
      prayerTitle: "Sinal da Santa Cruz",
      prayerText: "Em nome do Pai, e do Filho, e do Espírito Santo. Amém.",
      type: "prayer",
      nextLabel: "Iniciar Oração da Hora da Graça"
    });

    // 2. Oração inicial exata pedida pelo usuário
    steps.push({
      stageId: "abertura",
      stageIndex: 0,
      badge: "1ª Etapa · Oração Inicial da Hora da Graça",
      title: "Invocação à Conceição Imaculada de Maria",
      guidance:
        "Reze pausadamente esta súplica de abertura, pedindo a Nossa Senhora que derrame graças espirituais e temporais sobre o mundo inteiro.",
      prayerTitle: "Oração da Hora da Graça",
      prayerText:
        "“Conceição Imaculada de Maria, por todos os Vossos méritos, abri as portas do Vosso Coração e deixai espalhar, pelo mundo todo, graças incontáveis, repletas de bênçãos espirituais e temporais.”",
      type: "prayer",
      nextLabel: "Fazer meus Pedidos"
    });

    // 3. Momento dos Pedidos (sem caixa de texto, com sugestões focadas na conversão)
    steps.push({
      stageId: "pedidos",
      stageIndex: 1,
      badge: "2ª Etapa · Intenções do Coração",
      title: "Apresente seus Pedidos a Nossa Senhora",
      guidance:
        "Faça um breve momento de silêncio e eleve o coração a Deus pelas mãos da Imaculada Conceição. Se quiser ajuda para lembrar o que pedir, inspire-se nas sugestões abaixo:",
      suggestions: SUGESTOES_PEDIDOS,
      prayerTitle: "Súplica Confidente",
      prayerText:
        "Mãe Imaculada, entrego em Vossas mãos todos os pedidos que trago no coração, especialmente pela conversão dos pecadores e daqueles que mais amo. Seja feita sempre a vontade de Deus em minha vida. Amém.",
      type: "intentions",
      nextLabel: "Rezar o Salmo 50 Completo"
    });

    // 4. Salmo 50 (51) Completo — Miserere (antes das 7 Ave-Marias)
    steps.push({
      stageId: "salmo-50",
      stageIndex: 2,
      badge: "3ª Etapa · Salmo Penitencial (Miserere)",
      title: "Salmo 50 (51) Completo",
      guidance:
        "O Salmo 50 (Miserere) é uma das orações mais pedidas por Nossa Senhora na Hora da Graça, suplicando a misericórdia de Deus e a conversão dos corações. Reze pausadamente, se possível de braços abertos ou em profundo recolhimento.",
      salmoVersiculos: SALMO_50_VERSICULOS,
      prayerTitle: "Glória ao Pai",
      prayerText: GLORIA_AO_PAI,
      type: "psalm50",
      nextLabel: "Iniciar as 7 Ave-Marias"
    });

    // 5. 7 Ave-Marias em honra das 7 Dores do Coração Imaculado (7 passos explícitos)
    SETE_DORES.forEach((dor, idx) => {
      steps.push({
        stageId: "sete-ave-marias",
        stageIndex: 3,
        badge: `4ª Etapa · 7 Ave-Marias (${dor.numero} de 7)`,
        title: dor.titulo,
        guidance: dor.contexto,
        prayerTitle: `Ave-Maria (${dor.numero}/7)`,
        prayerText: AVE_MARIA,
        type: "prayer",
        subProgress: { current: idx, total: 7, label: "7 Dores do Coração Imaculado" },
        nextLabel: idx < 6 ? `Próxima Ave-Maria (${dor.numero + 1}/7)` : "Ir para os 3 Glórias ao Pai"
      });
    });

    // 6. 3 Glórias ao Pai intercalados explicitamente com "Rosa Mística, rogai por nós!" (6 passos)
    const pessoasTrindade = [
      "em honra a Deus Pai Criador",
      "em honra a Deus Filho Redentor",
      "em honra a Deus Espírito Santo Santificador"
    ];

    for (let i = 0; i < 3; i++) {
      steps.push({
        stageId: "tres-glorias",
        stageIndex: 4,
        badge: `5ª Etapa · 3 Glórias Intercalados (${i + 1}º Glória ao Pai)`,
        title: `${i + 1}º Glória ao Pai em Honra da Santíssima Trindade`,
        guidance: `Reze este ${i + 1}º Glória ao Pai ${pessoasTrindade[i]}. No passo seguinte rezaremos juntos a jaculatória intercalada.`,
        prayerTitle: "Glória ao Pai",
        prayerText: GLORIA_AO_PAI,
        type: "prayer",
        subProgress: { current: i * 2, total: 6, label: "3 Glórias intercalados com a Jaculatória" },
        nextLabel: "Rezar a Jaculatória"
      });

      steps.push({
        stageId: "tres-glorias",
        stageIndex: 4,
        badge: `5ª Etapa · Jaculatória Intercalada (${i + 1} de 3)`,
        title: "Jaculatória a Nossa Senhora Rosa Mística",
        guidance:
          "Após o Glória ao Pai, repita com devoção esta jaculatória pedindo a intercessão materna da Virgem Maria.",
        prayerTitle: "Jaculatória",
        prayerText: JACULATORIA_ROSA_MISTICA,
        type: "jaculatory",
        subProgress: { current: i * 2 + 1, total: 6, label: "3 Glórias intercalados com a Jaculatória" },
        nextLabel: i < 2 ? `Próximo: ${i + 2}º Glória ao Pai` : "Ler a Aparição de Montichiari"
      });
    }

    // 7. Narrativa da Sétima Aparição de Nossa Senhora em Montichiari
    steps.push({
      stageId: "aparicao",
      stageIndex: 5,
      badge: "6ª Etapa · Memória da Sétima Aparição em Montichiari",
      title: "A Promessa da Hora da Graça Universal",
      guidance:
        "Recorde com veneração as palavras de Nossa Senhora Rosa Mística à Irmã Pierina, que deram origem a esta Hora da Graça:",
      narrativeBlocks: NARRATIVA_MONTICHIARI,
      type: "narrative",
      nextLabel: "Ir para a Meditação da Paixão"
    });

    // 8. Meditação na Paixão e Morte de Jesus (5 quadros acompanháveis)
    MEDITACAO_PAIXAO.forEach((med, idx) => {
      steps.push({
        stageId: "paixao",
        stageIndex: 6,
        badge: `7ª Etapa · Meditação na Paixão e Morte de Jesus (${idx + 1} de 5)`,
        title: med.titulo,
        guidance: "Leia calmamente a Palavra de Deus e faça alguns instantes de silêncio contemplando o amor redentor de Cristo.",
        scriptureQuote: med.versiculo,
        scriptureRef: med.referencia,
        reflectionText: med.reflexao,
        prayerTitle: "Oração Breve",
        prayerText: med.jaculatoria,
        type: "meditation",
        subProgress: { current: idx, total: 5, label: "Passos da Paixão do Senhor" },
        nextLabel: idx < 4 ? "Próximo ponto da Paixão" : "Ir para o Santo Rosário"
      });
    });

    // 9. Rezar o Santo Rosário (oração mais escolhida na Hora da Graça)
    steps.push({
      stageId: "rosario",
      stageIndex: 7,
      badge: "8ª Etapa · Oração mais escolhida na Hora da Graça",
      title: "Rezar o Santo Rosário ou o Terço Mariano",
      guidance:
        "Na Hora da Graça, Nossa Senhora recomenda especialmente a oração do Santo Rosário. Você pode abrir o Terço Mariano guiado do ORANTIBUS em uma nova aba para rezar agora e, ao terminar, clicar abaixo para concluir a Hora da Graça.",
      prayerTitle: "Intenção para o Santo Rosário",
      prayerText:
        "Ofereço este Santo Rosário em união com o Coração Imaculado de Maria, pela conversão dos pecadores, pela santificação das famílias e pela paz no mundo inteiro. Amém.",
      type: "rosary-bridge",
      nextLabel: "Concluir a Hora da Graça"
    });

    return steps;
  }

  return {
    STAGES,
    buildSteps
  };
})();
