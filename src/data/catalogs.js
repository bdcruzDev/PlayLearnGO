/* ==========================================================================
       1. FUENTES DE DATOS JSON VERIFICADAS (63 VERBOS + 84 EJERCICIOS)
       ========================================================================== */
    var DEFAULT_VERBS = [
      { id: 1, base: "be", thirdPerson: "is", continuous: "being", past: "was/were", meaningEs: "ser / estar", meaningContinuousEs: "siendo / estando", meaningPastEs: "fue / fui / estuvo", isRegular: false, type: "irregular", example: "She is happy today." },
      { id: 2, base: "have", thirdPerson: "has", continuous: "having", past: "had", meaningEs: "tener", meaningContinuousEs: "teniendo", meaningPastEs: "tuvo / tuve", isRegular: false, type: "irregular", example: "We have two classes." },
      { id: 3, base: "do", thirdPerson: "does", continuous: "doing", past: "did", meaningEs: "hacer (acción)", meaningContinuousEs: "haciendo", meaningPastEs: "hizo / hice", isRegular: false, type: "irregular", example: "I do my homework." },
      { id: 4, base: "make", thirdPerson: "makes", continuous: "making", past: "made", meaningEs: "crear / fabricar", meaningContinuousEs: "creando / fabricando", meaningPastEs: "creó / hizo", isRegular: false, type: "irregular", example: "They make coffee." },
      { id: 5, base: "go", thirdPerson: "goes", continuous: "going", past: "went", meaningEs: "ir", meaningContinuousEs: "yendo", meaningPastEs: "fue / fui", isRegular: false, type: "irregular", example: "He goes to school." },
      { id: 6, base: "come", thirdPerson: "comes", continuous: "coming", past: "came", meaningEs: "venir", meaningContinuousEs: "viniendo", meaningPastEs: "vino / vine", isRegular: false, type: "irregular", example: "She came early." },
      { id: 7, base: "see", thirdPerson: "sees", continuous: "seeing", past: "saw", meaningEs: "ver", meaningContinuousEs: "viendo", meaningPastEs: "vio / vi", isRegular: false, type: "irregular", example: "I saw a bird." },
      { id: 8, base: "get", thirdPerson: "gets", continuous: "getting", past: "got", meaningEs: "obtener / conseguir", meaningContinuousEs: "obteniendo / consiguiendo", meaningPastEs: "obtuvo / consiguió", isRegular: false, type: "irregular", example: "We got tickets." },
      { id: 9, base: "take", thirdPerson: "takes", continuous: "taking", past: "took", meaningEs: "tomar / llevar", meaningContinuousEs: "tomando / llevando", meaningPastEs: "tomó / llevó", isRegular: false, type: "irregular", example: "She took the bus." },
      { id: 10, base: "give", thirdPerson: "gives", continuous: "giving", past: "gave", meaningEs: "dar", meaningContinuousEs: "dando", meaningPastEs: "dio / di", isRegular: false, type: "irregular", example: "He gave me a book." },
      { id: 11, base: "say", thirdPerson: "says", continuous: "saying", past: "said", meaningEs: "decir", meaningContinuousEs: "diciendo", meaningPastEs: "dijo / dije", isRegular: false, type: "irregular", example: "They said hello." },
      { id: 12, base: "tell", thirdPerson: "tells", continuous: "telling", past: "told", meaningEs: "contar / decir", meaningContinuousEs: "contando / diciendo", meaningPastEs: "contó / dijo", isRegular: false, type: "irregular", example: "She told a story." },
      { id: 13, base: "know", thirdPerson: "knows", continuous: "knowing", past: "knew", meaningEs: "saber / conocer", meaningContinuousEs: "sabiendo / conociendo", meaningPastEs: "supo / conoció", isRegular: false, type: "irregular", example: "I know the answer." },
      { id: 14, base: "think", thirdPerson: "thinks", continuous: "thinking", past: "thought", meaningEs: "pensar", meaningContinuousEs: "pensando", meaningPastEs: "pensó / pensé", isRegular: false, type: "irregular", example: "We think it is easy." },
      { id: 15, base: "find", thirdPerson: "finds", continuous: "finding", past: "found", meaningEs: "encontrar", meaningContinuousEs: "encontrando", meaningPastEs: "encontró / encontré", isRegular: false, type: "irregular", example: "He found his keys." },
      { id: 16, base: "eat", thirdPerson: "eats", continuous: "eating", past: "ate", meaningEs: "comer", meaningContinuousEs: "comiendo", meaningPastEs: "comió / comí", isRegular: false, type: "irregular", example: "They are eating lunch." },
      { id: 17, base: "drink", thirdPerson: "drinks", continuous: "drinking", past: "drank", meaningEs: "beber", meaningContinuousEs: "bebiendo", meaningPastEs: "bebió / bebí", isRegular: false, type: "irregular", example: "She drank water." },
      { id: 18, base: "write", thirdPerson: "writes", continuous: "writing", past: "wrote", meaningEs: "escribir", meaningContinuousEs: "escribiendo", meaningPastEs: "escribió / escribí", isRegular: false, type: "irregular", example: "I wrote a note." },
      { id: 19, base: "read", thirdPerson: "reads", continuous: "reading", past: "read", meaningEs: "leer", meaningContinuousEs: "leyendo", meaningPastEs: "leyó / leí", isRegular: false, type: "irregular", example: "He reads every night." },
      { id: 20, base: "speak", thirdPerson: "speaks", continuous: "speaking", past: "spoke", meaningEs: "hablar (idiomas)", meaningContinuousEs: "hablando", meaningPastEs: "habló / hablé", isRegular: false, type: "irregular", example: "We speak English." },
      { id: 21, base: "run", thirdPerson: "runs", continuous: "running", past: "ran", meaningEs: "correr", meaningContinuousEs: "corriendo", meaningPastEs: "corrió / corrí", isRegular: false, type: "irregular", example: "She is running fast." },
      { id: 22, base: "buy", thirdPerson: "buys", continuous: "buying", past: "bought", meaningEs: "comprar", meaningContinuousEs: "comprando", meaningPastEs: "compró / compré", isRegular: false, type: "irregular", example: "They bought fruit." },
      { id: 23, base: "bring", thirdPerson: "brings", continuous: "bringing", past: "brought", meaningEs: "traer", meaningContinuousEs: "trayendo", meaningPastEs: "trajo / traje", isRegular: false, type: "irregular", example: "He brought a laptop." },
      { id: 24, base: "meet", thirdPerson: "meets", continuous: "meeting", past: "met", meaningEs: "conocer / reunirse", meaningContinuousEs: "conociendo / reuniéndose", meaningPastEs: "conoció / se reunió", isRegular: false, type: "irregular", example: "We met at 5 PM." },
      { id: 25, base: "leave", thirdPerson: "leaves", continuous: "leaving", past: "left", meaningEs: "salir / dejar", meaningContinuousEs: "saliendo / dejando", meaningPastEs: "salió / dejó", isRegular: false, type: "irregular", example: "She left early." },
      { id: 26, base: "sleep", thirdPerson: "sleeps", continuous: "sleeping", past: "slept", meaningEs: "dormir", meaningContinuousEs: "durmiendo", meaningPastEs: "durmió / dormí", isRegular: false, type: "irregular", example: "The baby slept well." },
      { id: 27, base: "drive", thirdPerson: "drives", continuous: "driving", past: "drove", meaningEs: "conducir / manejar", meaningContinuousEs: "conduciendo / manejando", meaningPastEs: "condujo / manejó", isRegular: false, type: "irregular", example: "He is driving home." },
      { id: 28, base: "begin", thirdPerson: "begins", continuous: "beginning", past: "began", meaningEs: "empezar", meaningContinuousEs: "empezando", meaningPastEs: "empezó / empecé", isRegular: false, type: "irregular", example: "Class began at eight." },
      { id: 29, base: "break", thirdPerson: "breaks", continuous: "breaking", past: "broke", meaningEs: "romper", meaningContinuousEs: "rompiendo", meaningPastEs: "rompió / rompí", isRegular: false, type: "irregular", example: "Someone broke the cup." },
      { id: 30, base: "build", thirdPerson: "builds", continuous: "building", past: "built", meaningEs: "construir", meaningContinuousEs: "construyendo", meaningPastEs: "construyó / construí", isRegular: false, type: "irregular", example: "They built a bridge." },
      { id: 31, base: "win", thirdPerson: "wins", continuous: "winning", past: "won", meaningEs: "ganar", meaningContinuousEs: "ganando", meaningPastEs: "ganó / gané", isRegular: false, type: "irregular", example: "Our team won." },
      { id: 32, base: "lose", thirdPerson: "loses", continuous: "losing", past: "lost", meaningEs: "perder", meaningContinuousEs: "perdiendo", meaningPastEs: "perdió / perdí", isRegular: false, type: "irregular", example: "I lost my pen." },
      { id: 33, base: "work", thirdPerson: "works", continuous: "working", past: "worked", meaningEs: "trabajar", meaningContinuousEs: "trabajando", meaningPastEs: "trabajó / trabajé", isRegular: true, type: "regular", example: "She works from home." },
      { id: 34, base: "play", thirdPerson: "plays", continuous: "playing", past: "played", meaningEs: "jugar / tocar", meaningContinuousEs: "jugando / tocando", meaningPastEs: "jugó / jugué", isRegular: true, type: "regular", example: "We play soccer." },
      { id: 35, base: "study", thirdPerson: "studies", continuous: "studying", past: "studied", meaningEs: "estudiar", meaningContinuousEs: "estudiando", meaningPastEs: "estudió / estudié", isRegular: true, type: "regular", example: "They studied together." },
      { id: 36, base: "live", thirdPerson: "lives", continuous: "living", past: "lived", meaningEs: "vivir", meaningContinuousEs: "viviendo", meaningPastEs: "vivió / viví", isRegular: true, type: "regular", example: "I live in Managua." },
      { id: 37, base: "watch", thirdPerson: "watches", continuous: "watching", past: "watched", meaningEs: "ver / mirar", meaningContinuousEs: "viendo / mirando", meaningPastEs: "vio / miró", isRegular: true, type: "regular", example: "He watched a movie." },
      { id: 38, base: "listen", thirdPerson: "listens", continuous: "listening", past: "listened", meaningEs: "escuchar", meaningContinuousEs: "escuchando", meaningPastEs: "escuchó / escuché", isRegular: true, type: "regular", example: "She is listening now." },
      { id: 39, base: "walk", thirdPerson: "walks", continuous: "walking", past: "walked", meaningEs: "caminar", meaningContinuousEs: "caminando", meaningPastEs: "caminó / caminé", isRegular: true, type: "regular", example: "We walked to the park." },
      { id: 40, base: "talk", thirdPerson: "talks", continuous: "talking", past: "talked", meaningEs: "conversar / hablar", meaningContinuousEs: "conversando / hablando", meaningPastEs: "conversó / habló", isRegular: true, type: "regular", example: "They talked for hours." },
      { id: 41, base: "open", thirdPerson: "opens", continuous: "opening", past: "opened", meaningEs: "abrir", meaningContinuousEs: "abriendo", meaningPastEs: "abrió / abrí", isRegular: true, type: "regular", example: "Please open the door." },
      { id: 42, base: "close", thirdPerson: "closes", continuous: "closing", past: "closed", meaningEs: "cerrar", meaningContinuousEs: "cerrando", meaningPastEs: "cerró / cerré", isRegular: true, type: "regular", example: "He closed the window." },
      { id: 43, base: "help", thirdPerson: "helps", continuous: "helping", past: "helped", meaningEs: "ayudar", meaningContinuousEs: "ayudando", meaningPastEs: "ayudó / ayudé", isRegular: true, type: "regular", example: "Can you help me?" },
      { id: 44, base: "need", thirdPerson: "needs", continuous: "needing", past: "needed", meaningEs: "necesitar", meaningContinuousEs: "necesitando", meaningPastEs: "necesitó / necesité", isRegular: true, type: "regular", example: "I need more time." },
      { id: 45, base: "want", thirdPerson: "wants", continuous: "wanting", past: "wanted", meaningEs: "querer", meaningContinuousEs: "queriendo", meaningPastEs: "quiso / quise", isRegular: true, type: "regular", example: "She wants coffee." },
      { id: 46, base: "like", thirdPerson: "likes", continuous: "liking", past: "liked", meaningEs: "gustar", meaningContinuousEs: "gustando", meaningPastEs: "gustó / gusté", isRegular: true, type: "regular", example: "We like this app." },
      { id: 47, base: "stop", thirdPerson: "stops", continuous: "stopping", past: "stopped", meaningEs: "detener / parar", meaningContinuousEs: "deteniendo / parando", meaningPastEs: "detuvo / paró", isRegular: true, type: "regular", example: "The car stopped." },
      { id: 48, base: "plan", thirdPerson: "plans", continuous: "planning", past: "planned", meaningEs: "planear", meaningContinuousEs: "planeando", meaningPastEs: "planeó / planeé", isRegular: true, type: "regular", example: "They planned a trip." },
      { id: 49, base: "cook", thirdPerson: "cooks", continuous: "cooking", past: "cooked", meaningEs: "cocinar", meaningContinuousEs: "cocinando", meaningPastEs: "cocinó / cociné", isRegular: true, type: "regular", example: "He cooked pasta." },
      { id: 50, base: "clean", thirdPerson: "cleans", continuous: "cleaning", past: "cleaned", meaningEs: "limpiar", meaningContinuousEs: "limpiando", meaningPastEs: "limpió / limpié", isRegular: true, type: "regular", example: "She cleaned her room." },
      { id: 51, base: "start", thirdPerson: "starts", continuous: "starting", past: "started", meaningEs: "comenzar", meaningContinuousEs: "comenzando", meaningPastEs: "comenzó / comencé", isRegular: true, type: "regular", example: "We started on time." },
      { id: 52, base: "finish", thirdPerson: "finishes", continuous: "finishing", past: "finished", meaningEs: "terminar", meaningContinuousEs: "terminando", meaningPastEs: "terminó / terminé", isRegular: true, type: "regular", example: "I finished the test." },
      { id: 53, base: "visit", thirdPerson: "visits", continuous: "visiting", past: "visited", meaningEs: "visitar", meaningContinuousEs: "visitando", meaningPastEs: "visitó / visité", isRegular: true, type: "regular", example: "They visited family." },
      { id: 54, base: "travel", thirdPerson: "travels", continuous: "traveling", past: "traveled", meaningEs: "viajar", meaningContinuousEs: "viajando", meaningPastEs: "viajó / viajé", isRegular: true, type: "regular", example: "He traveled to Spain." },
      { id: 55, base: "ask", thirdPerson: "asks", continuous: "asking", past: "asked", meaningEs: "preguntar / pedir", meaningContinuousEs: "preguntando / pidiendo", meaningPastEs: "preguntó / pidió", isRegular: true, type: "regular", example: "She asked a question." },
      { id: 56, base: "answer", thirdPerson: "answers", continuous: "answering", past: "answered", meaningEs: "responder", meaningContinuousEs: "respondiendo", meaningPastEs: "respondió / respondí", isRegular: true, type: "regular", example: "He answered quickly." },
      { id: 57, base: "use", thirdPerson: "uses", continuous: "using", past: "used", meaningEs: "usar", meaningContinuousEs: "usando", meaningPastEs: "usó / usé", isRegular: true, type: "regular", example: "We use vanilla JS." },
      { id: 58, base: "try", thirdPerson: "tries", continuous: "trying", past: "tried", meaningEs: "intentar", meaningContinuousEs: "intentando", meaningPastEs: "intentó / intenté", isRegular: true, type: "regular", example: "Try again!" },
      { id: 59, base: "enjoy", thirdPerson: "enjoys", continuous: "enjoying", past: "enjoyed", meaningEs: "disfrutar", meaningContinuousEs: "disfrutando", meaningPastEs: "disfrutó / disfruté", isRegular: true, type: "regular", example: "I enjoy learning." },
      { id: 60, base: "wait", thirdPerson: "waits", continuous: "waiting", past: "waited", meaningEs: "esperar", meaningContinuousEs: "esperando", meaningPastEs: "esperó / esperé", isRegular: true, type: "regular", example: "Wait a second." },
      { id: 61, base: "call", thirdPerson: "calls", continuous: "calling", past: "called", meaningEs: "llamar", meaningContinuousEs: "llamando", meaningPastEs: "llamó / llamé", isRegular: true, type: "regular", example: "She called me." },
      { id: 62, base: "learn", thirdPerson: "learns", continuous: "learning", past: "learned", meaningEs: "aprender", meaningContinuousEs: "aprendiendo", meaningPastEs: "aprendió / aprendí", isRegular: true, type: "regular", example: "We learn every day." },
      { id: 63, base: "check", thirdPerson: "checks", continuous: "checking", past: "checked", meaningEs: "revisar", meaningContinuousEs: "revisando", meaningPastEs: "revisó / revisé", isRegular: true, type: "regular", example: "Check your answers." }
    ];

    var DEFAULT_EXERCISES = [
      // Present Simple (16)
      { id: "ps-1", module: "presentSimple", form: "+", kind: "choice", speech: "She drinks coffee every morning.", prompt: "She ___ coffee every morning.", formula: "Sujeto (he/she/it) + verbo(-s/-es)", options: ["drink", "drinks", "drinking", "drank"], correct: "drinks", explanation: "En 3ra persona singular (she) se agrega -s." },
      { id: "ps-2", module: "presentSimple", form: "+", kind: "choice", speech: "They study English on Mondays.", prompt: "They ___ English on Mondays.", formula: "Sujeto (I/you/we/they) + verbo base", options: ["studies", "study", "studying", "studied"], correct: "study", explanation: "Con 'they' el verbo va en forma base." },
      { id: "ps-3", module: "presentSimple", form: "+", kind: "choice", speech: "He watches TV at night.", prompt: "He ___ TV at night.", formula: "Verbos terminados en -ch/-sh/-o + -es", options: ["watchs", "watches", "watch", "watching"], correct: "watches", explanation: "'watch' agrega -es en 3ra persona." },
      { id: "ps-4", module: "presentSimple", form: "-", kind: "choice", speech: "He doesn't like pizza.", prompt: "He ___ like pizza.", formula: "Sujeto + doesn't + verbo base", options: ["don't", "doesn't", "isn't", "didn't"], correct: "doesn't", explanation: "Negación con 'he' usa 'doesn't' + verbo base." },
      { id: "ps-5", module: "presentSimple", form: "-", kind: "choice", speech: "We don't work on Sundays.", prompt: "We ___ work on Sundays.", formula: "Sujeto (I/you/we/they) + don't + verbo base", options: ["doesn't", "don't", "aren't", "not"], correct: "don't", explanation: "Con 'we' se usa 'don't'." },
      { id: "ps-6", module: "presentSimple", form: "-", kind: "reorder", speech: "She does not play tennis.", prompt: "Ella no juega tenis.", formula: "Sujeto + does not + verbo base + complemento", answer: ["She", "does", "not", "play", "tennis."], distractors: ["plays", "is"] },
      { id: "ps-7", module: "presentSimple", form: "?", kind: "choice", speech: "Does she speak French?", prompt: "___ she speak French?", formula: "Does + sujeto (he/she/it) + verbo base?", options: ["Do", "Does", "Are", "Did"], correct: "Does", explanation: "Pregunta en Presente Simple con 'she' inicia con 'Does'." },
      { id: "ps-8", module: "presentSimple", form: "?", kind: "choice", speech: "Do you live near here?", prompt: "___ you live near here?", formula: "Do + sujeto (I/you/we/they) + verbo base?", options: ["Does", "Do", "Is", "Were"], correct: "Do", explanation: "Con 'you' se pregunta con 'Do'." },
      { id: "ps-9", module: "presentSimple", form: "?", kind: "reorder", speech: "Do they read books?", prompt: "¿Ellos leen libros?", formula: "Do/Does + sujeto + verbo base + objeto?", answer: ["Do", "they", "read", "books?"], distractors: ["reads", "are"] },
      { id: "ps-10", module: "presentSimple", form: "+", kind: "structure", speech: "Tom works in a bank.", prompt: "Tom works in a bank.", formula: "Identifica la estructura de la oración", options: ["Sujeto + verbo(-s) + complemento", "Sujeto + be + verbo-ing", "Auxiliar + sujeto + verbo base?"], correct: "Sujeto + verbo(-s) + complemento", explanation: "Afirmación en Presente Simple en 3ra persona." },
      { id: "ps-11", module: "presentSimple", form: "-", kind: "structure", speech: "I don't eat meat.", prompt: "I don't eat meat.", formula: "Identifica la estructura de la oración", options: ["Sujeto + don't/doesn't + verbo base", "Sujeto + did not + verbo base", "Sujeto + am/is/are + not + -ing"], correct: "Sujeto + don't/doesn't + verbo base", explanation: "Negación en Presente Simple." },
      { id: "ps-12", module: "presentSimple", form: "?", kind: "structure", speech: "Does it rain often?", prompt: "Does it rain often?", formula: "Identifica la estructura de la oración", options: ["Do/Does + sujeto + verbo base?", "Did + sujeto + verbo base?", "Be + sujeto + verbo-ing?"], correct: "Do/Does + sujeto + verbo base?", explanation: "Interrogación en Presente Simple." },
      { id: "ps-13", module: "presentSimple", form: "+", kind: "cloze", speech: "Sofia wakes up early and walks to class.", prompt: "Completa la rutina de Sofía:", formula: "Verbos en 3ra persona singular", text: "Sofia ___0___ up at 6 AM. She ___1___ breakfast and ___2___ to class.", blanks: [
        { answer: "wakes", options: ["wakes", "wake", "waking"] },
        { answer: "has", options: ["has", "have", "having"] },
        { answer: "walks", options: ["walks", "walk", "walked"] }
      ], explanation: "Todas las acciones de Sofía van en 3ra persona singular." },
      { id: "ps-14", module: "presentSimple", form: "-", kind: "choice", speech: "My brother doesn't drive.", prompt: "My brother ___ drive.", formula: "Sujeto singular + doesn't + verbo base", options: ["doesn't", "don't", "drives", "didn't"], correct: "doesn't", explanation: "'My brother' equivale a 'he'." },
      { id: "ps-15", module: "presentSimple", form: "?", kind: "choice", speech: "Where do you work?", prompt: "Where ___ you work?", formula: "Wh- + do/does + sujeto + verbo base?", options: ["do", "does", "are", "did"], correct: "do", explanation: "Pregunta con 'Where' + 'do' + 'you'." },
      { id: "ps-16", module: "presentSimple", form: "+", kind: "reorder", speech: "We learn new words daily.", prompt: "Nosotros aprendemos palabras nuevas a diario.", formula: "Sujeto + verbo base + objeto + frecuencia", answer: ["We", "learn", "new", "words", "daily."], distractors: ["learns", "learning"] },

      // Present Continuous (16)
      { id: "pc-1", module: "presentContinuous", form: "+", kind: "choice", speech: "I am studying right now.", prompt: "I ___ studying right now.", formula: "I + am + verbo-ing", options: ["am", "is", "are", "was"], correct: "am", explanation: "Con 'I' siempre va 'am'." },
      { id: "pc-2", module: "presentContinuous", form: "+", kind: "choice", speech: "They are playing soccer.", prompt: "They ___ playing soccer.", formula: "They/We/You + are + verbo-ing", options: ["am", "is", "are", "were"], correct: "are", explanation: "Con 'they' se usa 'are'." },
      { id: "pc-3", module: "presentContinuous", form: "+", kind: "choice", speech: "She is writing an email.", prompt: "She ___ writing an email.", formula: "He/She/It + is + verbo-ing", options: ["am", "is", "are", "did"], correct: "is", explanation: "Con 'she' se usa 'is'." },
      { id: "pc-4", module: "presentContinuous", form: "-", kind: "choice", speech: "He isn't sleeping now.", prompt: "He ___ sleeping now.", formula: "Sujeto + is/are/am + not + verbo-ing", options: ["aren't", "isn't", "doesn't", "didn't"], correct: "isn't", explanation: "Con 'he' en negativo se usa 'isn't'." },
      { id: "pc-5", module: "presentContinuous", form: "-", kind: "choice", speech: "We aren't watching TV.", prompt: "We ___ watching TV.", formula: "Sujeto + aren't + verbo-ing", options: ["isn't", "aren't", "don't", "wasn't"], correct: "aren't", explanation: "Con 'we' se usa 'aren't'." },
      { id: "pc-6", module: "presentContinuous", form: "-", kind: "reorder", speech: "I am not running today.", prompt: "No estoy corriendo hoy.", formula: "Sujeto + am not + verbo-ing + tiempo", answer: ["I", "am", "not", "running", "today."], distractors: ["run", "is"] },
      { id: "pc-7", module: "presentContinuous", form: "?", kind: "choice", speech: "Are you listening to me?", prompt: "___ you listening to me?", formula: "Am/Is/Are + sujeto + verbo-ing?", options: ["Do", "Are", "Is", "Did"], correct: "Are", explanation: "Con 'you' se pregunta con 'Are'." },
      { id: "pc-8", module: "presentContinuous", form: "?", kind: "choice", speech: "Is it raining outside?", prompt: "___ it raining outside?", formula: "Is + it + verbo-ing?", options: ["Are", "Do", "Is", "Does"], correct: "Is", explanation: "Con 'it' se pregunta con 'Is'." },
      { id: "pc-9", module: "presentContinuous", form: "?", kind: "reorder", speech: "Is she cooking dinner?", prompt: "¿Está ella cocinando la cena?", formula: "Is/Are + sujeto + verbo-ing + objeto?", answer: ["Is", "she", "cooking", "dinner?"], distractors: ["cooks", "Do"] },
      { id: "pc-10", module: "presentContinuous", form: "+", kind: "structure", speech: "We are learning English.", prompt: "We are learning English.", formula: "Identifica la estructura de la oración", options: ["Sujeto + am/is/are + verbo-ing", "Sujeto + verbo(-s)", "Did + sujeto + verbo base?"], correct: "Sujeto + am/is/are + verbo-ing", explanation: "Afirmación en Presente Continuo." },
      { id: "pc-11", module: "presentContinuous", form: "-", kind: "structure", speech: "They aren't coming today.", prompt: "They aren't coming today.", formula: "Identifica la estructura de la oración", options: ["Sujeto + am/is/are + not + verbo-ing", "Sujeto + don't + verbo base", "Sujeto + didn't + verbo base"], correct: "Sujeto + am/is/are + not + verbo-ing", explanation: "Negación en Presente Continuo." },
      { id: "pc-12", module: "presentContinuous", form: "?", kind: "structure", speech: "Are they waiting outside?", prompt: "Are they waiting outside?", formula: "Identifica la estructura de la oración", options: ["Am/Is/Are + sujeto + verbo-ing?", "Do/Does + sujeto + verbo base?", "Did + sujeto + verbo base?"], correct: "Am/Is/Are + sujeto + verbo-ing?", explanation: "Interrogación en Presente Continuo." },
      { id: "pc-13", module: "presentContinuous", form: "+", kind: "cloze", speech: "Right now I am reading and my friends are talking.", prompt: "Completa la escena actual:", formula: "am/is/are + -ing", text: "Right now I ___0___ reading, and my friends ___1___ talking.", blanks: [
        { answer: "am", options: ["am", "is", "are"] },
        { answer: "are", options: ["are", "is", "am"] }
      ], explanation: "'I am' y 'friends are' + -ing." },
      { id: "pc-14", module: "presentContinuous", form: "+", kind: "choice", speech: "They are stopping the car.", prompt: "Stop + -ing se escribe:", formula: "Consonante-vocal-consonante -> duplicar en -ing", options: ["stoping", "stopping", "stopped", "stops"], correct: "stopping", explanation: "Se duplica la 'p' final en 'stopping'." },
      { id: "pc-15", module: "presentContinuous", form: "?", kind: "choice", speech: "What are you doing?", prompt: "What ___ you doing?", formula: "Wh- + are + you + doing?", options: ["is", "are", "do", "did"], correct: "are", explanation: "Con 'you' va 'are'." },
      { id: "pc-16", module: "presentContinuous", form: "+", kind: "reorder", speech: "He is making tea.", prompt: "Él está preparando té.", formula: "Sujeto + is + verbo-ing + objeto", answer: ["He", "is", "making", "tea."], distractors: ["makeing", "makes"] },

      // Past Simple (16)
      { id: "pa-1", module: "pastSimple", form: "+", kind: "choice", speech: "Yesterday I went to the park.", prompt: "Yesterday I ___ to the park.", formula: "Sujeto + verbo en pasado (irregular)", options: ["go", "goes", "went", "gone"], correct: "went", explanation: "El pasado de 'go' es 'went'." },
      { id: "pa-2", module: "pastSimple", form: "+", kind: "choice", speech: "She worked late last night.", prompt: "She ___ late last night.", formula: "Sujeto + verbo regular + -ed", options: ["work", "works", "worked", "working"], correct: "worked", explanation: "Verbo regular 'work' -> 'worked'." },
      { id: "pa-3", module: "pastSimple", form: "+", kind: "choice", speech: "We saw a great film.", prompt: "We ___ a great film.", formula: "Sujeto + pasado irregular", options: ["see", "saw", "seen", "sees"], correct: "saw", explanation: "El pasado de 'see' es 'saw'." },
      { id: "pa-4", module: "pastSimple", form: "-", kind: "choice", speech: "He didn't buy the phone.", prompt: "He ___ buy the phone.", formula: "Sujeto + didn't + verbo base", options: ["don't", "doesn't", "didn't", "wasn't"], correct: "didn't", explanation: "En negación de pasado se usa 'didn't' + verbo base." },
      { id: "pa-5", module: "pastSimple", form: "-", kind: "choice", speech: "They didn't finish on time.", prompt: "They ___ finish on time.", formula: "Sujeto + didn't + verbo base", options: ["didn't", "finished", "weren't", "haven't"], correct: "didn't", explanation: "Con 'didn't' el verbo queda en 'finish'." },
      { id: "pa-6", module: "pastSimple", form: "-", kind: "reorder", speech: "I did not sleep well.", prompt: "No dormí bien.", formula: "Sujeto + did not + verbo base + adverbio", answer: ["I", "did", "not", "sleep", "well."], distractors: ["slept", "do"] },
      { id: "pa-7", module: "pastSimple", form: "?", kind: "choice", speech: "Did you visit your family?", prompt: "___ you visit your family?", formula: "Did + sujeto + verbo base?", options: ["Do", "Does", "Did", "Were"], correct: "Did", explanation: "Las preguntas en Pasado Simple inician con 'Did'." },
      { id: "pa-8", module: "pastSimple", form: "?", kind: "choice", speech: "Did she write the letter?", prompt: "Did she ___ the letter?", formula: "Did + sujeto + verbo base", options: ["wrote", "write", "writes", "writing"], correct: "write", explanation: "Tras 'Did' el verbo vuelve a su forma base 'write'." },
      { id: "pa-9", module: "pastSimple", form: "?", kind: "reorder", speech: "Did they win the game?", prompt: "¿Ganaron ellos el partido?", formula: "Did + sujeto + verbo base + objeto?", answer: ["Did", "they", "win", "the", "game?"], distractors: ["won", "Do"] },
      { id: "pa-10", module: "pastSimple", form: "+", kind: "structure", speech: "Lucas studied all weekend.", prompt: "Lucas studied all weekend.", formula: "Identifica la estructura de la oración", options: ["Sujeto + verbo en pasado + tiempo", "Sujeto + am/is/are + -ing", "Did + sujeto + verbo base?"], correct: "Sujeto + verbo en pasado + tiempo", explanation: "Afirmación en Pasado Simple." },
      { id: "pa-11", module: "pastSimple", form: "-", kind: "structure", speech: "We didn't travel last year.", prompt: "We didn't travel last year.", formula: "Identifica la estructura de la oración", options: ["Sujeto + didn't + verbo base", "Sujeto + don't + verbo base", "Sujeto + wasn't + -ing"], correct: "Sujeto + didn't + verbo base", explanation: "Negación en Pasado Simple." },
      { id: "pa-12", module: "pastSimple", form: "?", kind: "structure", speech: "Did he call you?", prompt: "Did he call you?", formula: "Identifica la estructura de la oración", options: ["Did + sujeto + verbo base?", "Does + sujeto + verbo base?", "Are + sujeto + verbo-ing?"], correct: "Did + sujeto + verbo base?", explanation: "Interrogación en Pasado Simple." },
      { id: "pa-13", module: "pastSimple", form: "+", kind: "cloze", speech: "Last Sunday we met and ate tacos.", prompt: "Completa el relato de ayer:", formula: "Verbos en pasado simple", text: "Last Sunday we ___0___ at 2 PM and ___1___ tacos.", blanks: [
        { answer: "met", options: ["met", "meet", "meeting"] },
        { answer: "ate", options: ["ate", "eat", "eats"] }
      ], explanation: "Pasado de 'meet' es 'met' y de 'eat' es 'ate'." },
      { id: "pa-14", module: "pastSimple", form: "+", kind: "choice", speech: "She studied hard.", prompt: "Pasado regular de 'study':", formula: "Consonante + y -> -ied", options: ["studyed", "studied", "studys", "studying"], correct: "studied", explanation: "'study' cambia 'y' por 'ied'." },
      { id: "pa-15", module: "pastSimple", form: "?", kind: "choice", speech: "When did you arrive?", prompt: "When ___ you arrive?", formula: "Wh- + did + sujeto + verbo base?", options: ["do", "did", "was", "are"], correct: "did", explanation: "Pregunta en pasado con 'When' usa 'did'." },
      { id: "pa-16", module: "pastSimple", form: "+", kind: "reorder", speech: "He bought a new coat.", prompt: "Él compró un abrigo nuevo.", formula: "Sujeto + pasado irregular + objeto", answer: ["He", "bought", "a", "new", "coat."], distractors: ["buyed", "buys"] },

      // Present Simple (ampliacion: 17-28)
      { id: "ps-17", module: "presentSimple", form: "+", kind: "choice", speech: "The baby cries at night.", prompt: "The baby ___ at night.", formula: "Sujeto singular + verbo base + -s/-es", options: ["cry", "cries", "crying", "cried"], correct: "cries", explanation: "The baby es singular y cries es la forma correcta de 3ra persona." },
      { id: "ps-18", module: "presentSimple", form: "-", kind: "reorder", speech: "I do not understand the question.", prompt: "No entiendo la pregunta.", formula: "Sujeto + don't/doesn't + verbo base", answer: ["I", "do", "not", "understand", "the", "question."], distractors: ["don't", "understands"] },
      { id: "ps-19", module: "presentSimple", form: "?", kind: "choice", speech: "Do your parents live here?", prompt: "___ your parents live here?", formula: "Sujeto plural + do", options: ["Does", "Do", "Is", "Did"], correct: "Do", explanation: "Parents es plural, por lo que la pregunta usa Do." },
      { id: "ps-20", module: "presentSimple", form: "+", kind: "cloze", speech: "Marta cooks and cleans at home.", prompt: "Completa las rutinas de Marta:", formula: "3ra persona singular", text: "Marta ___0___ lunch and ___1___ her room every day.", blanks: [
        { answer: "cooks", options: ["cook", "cooks", "cooking"] },
        { answer: "cleans", options: ["clean", "cleans", "cleaned"] }
      ], explanation: "Con Marta se agrega -s al verbo: cooks y cleans." },
      { id: "ps-21", module: "presentSimple", form: "-", kind: "choice", speech: "The cats do not sleep outside.", prompt: "The cats ___ sleep outside.", formula: "Sujeto plural + don't", options: ["doesn't", "don't", "aren't", "isn't"], correct: "don't", explanation: "Cats es plural, por lo que se usa don't." },
      { id: "ps-22", module: "presentSimple", form: "?", kind: "reorder", speech: "Does he need help?", prompt: "¿Él necesita ayuda?", formula: "Does + sujeto + verbo base", answer: ["Does", "he", "need", "help?"], distractors: ["needs", "Do"] },
      { id: "ps-23", module: "presentSimple", form: "+", kind: "choice", speech: "My sister goes to the gym.", prompt: "My sister ___ to the gym.", formula: "Verbos terminados en -o + -es", options: ["go", "goes", "going", "gone"], correct: "goes", explanation: "Con she/he/it, el verbo go toma la forma goes." },
      { id: "ps-24", module: "presentSimple", form: "?", kind: "choice", speech: "What time does the train arrive?", prompt: "What time ___ the train arrive?", formula: "Wh-word + does + sujeto singular", options: ["do", "does", "did", "is"], correct: "does", explanation: "The train es singular y requiere does." },
      { id: "ps-25", module: "presentSimple", form: "+", kind: "structure", speech: "Nora and Luis teach English.", prompt: "Nora and Luis teach English.", formula: "Identifica la estructura", options: ["Sujeto plural + verbo base + complemento", "Sujeto singular + verbo(-s)", "Did + sujeto + verbo base?"], correct: "Sujeto plural + verbo base + complemento", explanation: "Con un sujeto plural se usa el verbo base: teach." },
      { id: "ps-26", module: "presentSimple", form: "-", kind: "structure", speech: "It doesn't rain in the desert.", prompt: "It doesn't rain in the desert.", formula: "Identifica la estructura", options: ["Sujeto + doesn't + verbo base", "Sujeto + didn't + verbo base", "Sujeto + isn't + verbo-ing"], correct: "Sujeto + doesn't + verbo base", explanation: "It es 3ra persona y la negación usa doesn't." },
      { id: "ps-27", module: "presentSimple", form: "?", kind: "choice", speech: "How often do they travel?", prompt: "How often ___ they travel?", formula: "Frecuencia + do/does + sujeto", options: ["does", "do", "did", "are"], correct: "do", explanation: "They es plural y la pregunta usa do." },
      { id: "ps-28", module: "presentSimple", form: "+", kind: "reorder", speech: "We play basketball after school.", prompt: "Jugamos básquetbol después de clases.", formula: "Sujeto + verbo base + complemento", answer: ["We", "play", "basketball", "after", "school."], distractors: ["plays", "playing"] },

      // Present Continuous (ampliacion: 17-28)
      { id: "pc-17", module: "presentContinuous", form: "+", kind: "choice", speech: "She is making breakfast.", prompt: "She ___ making breakfast.", formula: "Sujeto singular + is", options: ["am", "is", "are", "does"], correct: "is", explanation: "She requiere is en el Presente Continuo." },
      { id: "pc-18", module: "presentContinuous", form: "-", kind: "reorder", speech: "The students are not listening.", prompt: "Los estudiantes no están escuchando.", formula: "Sujeto + are not + verbo-ing", answer: ["The", "students", "are", "not", "listening."], distractors: ["is", "listen"] },
      { id: "pc-19", module: "presentContinuous", form: "?", kind: "choice", speech: "Is your brother waiting outside?", prompt: "___ your brother waiting outside?", formula: "Is + sujeto singular", options: ["Are", "Is", "Do", "Does"], correct: "Is", explanation: "Your brother es singular y usa is." },
      { id: "pc-20", module: "presentContinuous", form: "+", kind: "cloze", speech: "Now Ana is cooking and Tom is cleaning.", prompt: "Completa la escena:", formula: "Be + verbo-ing", text: "Right now Ana ___0___ cooking and Tom ___1___ cleaning.", blanks: [
        { answer: "is", options: ["is", "are", "am"] },
        { answer: "is", options: ["is", "are", "am"] }
      ], explanation: "Ana y Tom son sujetos singulares, por eso cada oración usa is." },
      { id: "pc-21", module: "presentContinuous", form: "-", kind: "choice", speech: "I am not using my phone.", prompt: "I ___ using my phone.", formula: "I + am not", options: ["isn't", "aren't", "am not", "don't"], correct: "am not", explanation: "Con I se usa am not." },
      { id: "pc-22", module: "presentContinuous", form: "?", kind: "reorder", speech: "Are they studying now?", prompt: "¿Están ellos estudiando ahora?", formula: "Are + sujeto + verbo-ing", answer: ["Are", "they", "studying", "now?"], distractors: ["They", "study"] },
      { id: "pc-23", module: "presentContinuous", form: "+", kind: "choice", speech: "The dog is running in the park.", prompt: "The dog ___ running in the park.", formula: "Sujeto singular + is", options: ["am", "is", "are", "was"], correct: "is", explanation: "The dog es singular y usa is." },
      { id: "pc-24", module: "presentContinuous", form: "?", kind: "choice", speech: "What are you doing now?", prompt: "What ___ you doing now?", formula: "Wh-word + are + you", options: ["is", "are", "do", "did"], correct: "are", explanation: "Con you se usa are para preguntar." },
      { id: "pc-25", module: "presentContinuous", form: "+", kind: "structure", speech: "I am learning new words.", prompt: "I am learning new words.", formula: "Identifica la estructura", options: ["Sujeto + am/is/are + verbo-ing", "Sujeto + verbo(-s)", "Sujeto + did + verbo base"], correct: "Sujeto + am/is/are + verbo-ing", explanation: "I am learning es una afirmación en Presente Continuo." },
      { id: "pc-26", module: "presentContinuous", form: "-", kind: "structure", speech: "She is not sleeping.", prompt: "She is not sleeping.", formula: "Identifica la estructura", options: ["Sujeto + is/are/am + not + verbo-ing", "Sujeto + doesn't + verbo base", "Sujeto + didn't + verbo base"], correct: "Sujeto + is/are/am + not + verbo-ing", explanation: "La negación añade not después de am/is/are." },
      { id: "pc-27", module: "presentContinuous", form: "?", kind: "structure", speech: "Is it raining outside?", prompt: "Is it raining outside?", formula: "Identifica la estructura", options: ["Am/Is/Are + sujeto + verbo-ing?", "Do/Does + sujeto + verbo base?", "Did + sujeto + verbo base?"], correct: "Am/Is/Are + sujeto + verbo-ing?", explanation: "La pregunta invierte el verbo be y el sujeto." },
      { id: "pc-28", module: "presentContinuous", form: "+", kind: "reorder", speech: "We are having dinner.", prompt: "Estamos cenando.", formula: "Sujeto + are + verbo-ing", answer: ["We", "are", "having", "dinner."], distractors: ["is", "have"] },

      // Past Simple (ampliacion: 17-28)
      { id: "pa-17", module: "pastSimple", form: "+", kind: "choice", speech: "They cleaned the kitchen yesterday.", prompt: "They ___ the kitchen yesterday.", formula: "Verbo regular + -ed", options: ["clean", "cleaned", "cleaning", "cleans"], correct: "cleaned", explanation: "Clean es regular y agrega -ed en Pasado Simple." },
      { id: "pa-18", module: "pastSimple", form: "-", kind: "reorder", speech: "We did not miss the bus.", prompt: "No perdimos el autobús.", formula: "Sujeto + did not + verbo base", answer: ["We", "did", "not", "miss", "the", "bus."], distractors: ["missed", "didn't"] },
      { id: "pa-19", module: "pastSimple", form: "?", kind: "choice", speech: "Did Maria call you?", prompt: "___ Maria call you?", formula: "Did + sujeto + verbo base", options: ["Do", "Does", "Did", "Was"], correct: "Did", explanation: "Las preguntas de Pasado Simple usan Did." },
      { id: "pa-20", module: "pastSimple", form: "+", kind: "cloze", speech: "Yesterday we visited and learned.", prompt: "Completa el relato:", formula: "Pasado regular", text: "Yesterday we ___0___ the museum and ___1___ a lot.", blanks: [
        { answer: "visited", options: ["visit", "visited", "visiting"] },
        { answer: "learned", options: ["learn", "learned", "learning"] }
      ], explanation: "Los verbos visit y learn son regulares y usan -ed." },
      { id: "pa-21", module: "pastSimple", form: "-", kind: "choice", speech: "Ana didn't arrive late.", prompt: "Ana ___ arrive late.", formula: "Sujeto + didn't + verbo base", options: ["didn't", "don't", "doesn't", "wasn't"], correct: "didn't", explanation: "Didn't va seguido del verbo base arrive." },
      { id: "pa-22", module: "pastSimple", form: "?", kind: "reorder", speech: "Did you finish the homework?", prompt: "¿Terminaste la tarea?", formula: "Did + sujeto + verbo base", answer: ["Did", "you", "finish", "the", "homework?"], distractors: ["finished", "Do"] },
      { id: "pa-23", module: "pastSimple", form: "+", kind: "choice", speech: "They took the train.", prompt: "They ___ the train.", formula: "Pasado irregular de take", options: ["take", "takes", "took", "taken"], correct: "took", explanation: "El pasado irregular de take es took." },
      { id: "pa-24", module: "pastSimple", form: "?", kind: "choice", speech: "When did he leave?", prompt: "When ___ he leave?", formula: "Wh-word + did + sujeto", options: ["do", "did", "does", "was"], correct: "did", explanation: "When se combina con Did para hacer una pregunta en pasado." },
      { id: "pa-25", module: "pastSimple", form: "+", kind: "structure", speech: "Luis bought a ticket.", prompt: "Luis bought a ticket.", formula: "Identifica la estructura", options: ["Sujeto + verbo irregular en pasado", "Sujeto + am/is/are + -ing", "Did + sujeto + verbo base?"], correct: "Sujeto + verbo irregular en pasado", explanation: "Bought es el pasado irregular de buy." },
      { id: "pa-26", module: "pastSimple", form: "-", kind: "structure", speech: "She didn't watch the film.", prompt: "She didn't watch the film.", formula: "Identifica la estructura", options: ["Sujeto + didn't + verbo base", "Sujeto + don't + verbo base", "Sujeto + wasn't + verbo-ing"], correct: "Sujeto + didn't + verbo base", explanation: "La negación en Pasado Simple usa didn't + forma base." },
      { id: "pa-27", module: "pastSimple", form: "?", kind: "structure", speech: "Did they arrive on time?", prompt: "Did they arrive on time?", formula: "Identifica la estructura", options: ["Did + sujeto + verbo base?", "Do/Does + sujeto + verbo base?", "Be + sujeto + verbo-ing?"], correct: "Did + sujeto + verbo base?", explanation: "Did inicia la pregunta y el verbo permanece en forma base." },
      { id: "pa-28", module: "pastSimple", form: "+", kind: "reorder", speech: "We ate dinner at seven.", prompt: "Cenamos a las siete.", formula: "Sujeto + pasado irregular + objeto", answer: ["We", "ate", "dinner", "at", "seven."], distractors: ["eat", "eated"] }
    ];

    /* ==========================================================================
       2. CATÁLOGO DE 100 LOGROS (50 GENERALES + 10 POR CADA UNO DE LOS 5 TEMAS)
       ========================================================================== */
    var TOPICS_META = [
      { id: "present_simple", stateKey: "presentSimple", label: "Presente Simple", icon: "☀️" },
      { id: "present_continuous", stateKey: "presentContinuous", label: "Presente Continuo", icon: "⚡" },
      { id: "past_simple", stateKey: "pastSimple", label: "Pasado Simple", icon: "🕰️" },
      { id: "verbs_only", stateKey: "verbs", label: "Verbos", icon: "📚" },
      { id: "mixed", stateKey: "mixed", label: "Modo Mixto", icon: "🎲" }
    ];

    var TOPIC_ACHIEVEMENT_TEMPLATES = [
      { suffix: "first_run", name: "Inicio", desc: "Completa 1 test", metric: "runs", goal: 1, icon: "🌱" },
      { suffix: "runs_5", name: "Constancia x5", desc: "Completa 5 tests", metric: "runs", goal: 5, icon: "📘" },
      { suffix: "runs_15", name: "Rutina x15", desc: "Completa 15 tests", metric: "runs", goal: 15, icon: "📗" },
      { suffix: "pass_1", name: "Aprobado", desc: "Aprueba (≥70%) 1 test", metric: "passes", goal: 1, icon: "✅" },
      { suffix: "pass_5", name: "Soltura x5", desc: "Aprueba (≥70%) 5 tests", metric: "passes", goal: 5, icon: "🏅" },
      { suffix: "perfect_1", name: "Precisión 100%", desc: "Logra 100% en 1 test", metric: "perfects", goal: 1, icon: "🎯" },
      { suffix: "no_hints_1", name: "Sin Pista", desc: "Aprueba 1 test sin pistas", metric: "noHintPasses", goal: 1, icon: "🧠" },
      { suffix: "hits_25", name: "25 Aciertos", desc: "Acumula 25 aciertos", metric: "hits", goal: 25, icon: "⚡" },
      { suffix: "hits_75", name: "75 Aciertos", desc: "Acumula 75 aciertos", metric: "hits", goal: 75, icon: "🔥" },
      { suffix: "runs_30", name: "Dominio x30", desc: "Completa 30 tests", metric: "runs", goal: 30, icon: "👑" }
    ];

    function buildAchievementsCatalog() {
      const general = [];
      const testMilestones = [1, 3, 5, 10, 15, 20, 25, 35, 50, 75];
      testMilestones.forEach((g, i) => general.push({ id: `gen_tests_${g}`, category: "general", name: `Práctica #${i + 1} (${g})`, desc: `Completa ${g} test(s) en total`, icon: "📝", goal: g, getVal: s => s.history.length }));

      const hitMilestones = [10, 20, 35, 50, 75, 100, 150, 200, 300, 500];
      hitMilestones.forEach((g, i) => general.push({ id: `gen_hits_${g}`, category: "general", name: `Puntería #${i + 1} (${g})`, desc: `Acumula ${g} respuestas correctas`, icon: "🎯", goal: g, getVal: s => s.totalCorrect }));

      const xpMilestones = [50, 150, 300, 500, 1000, 1500, 2500, 4000, 6000, 10000];
      xpMilestones.forEach((g, i) => general.push({ id: `gen_xp_${g}`, category: "general", name: `Energía #${i + 1} (${g} XP)`, desc: `Alcanza ${g} XP acumulados`, icon: "⭐", goal: g, getVal: s => s.xp }));

      const passMilestones = [1, 3, 5, 10, 15, 20, 30, 40, 50, 75];
      passMilestones.forEach((g, i) => general.push({ id: `gen_pass_${g}`, category: "general", name: `Aprobados #${i + 1} (${g})`, desc: `Aprueba ${g} test(s) con ≥70%`, icon: "🏆", goal: g, getVal: s => s.passedTests }));

      const special = [
        { id: "gen_no_hint_1", name: "Autonomía 1", desc: "Completa 1 test sin usar pistas", icon: "💡", goal: 1, getVal: s => s.noHintTests },
        { id: "gen_no_hint_5", name: "Autonomía 5", desc: "Completa 5 tests sin usar pistas", icon: "🧠", goal: 5, getVal: s => s.noHintTests },
        { id: "gen_perfect_1", name: "Sin Fallos 1", desc: "Logra 100% en 1 test", icon: "💎", goal: 1, getVal: s => s.perfectTests },
        { id: "gen_perfect_5", name: "Sin Fallos 5", desc: "Logra 100% en 5 tests", icon: "👑", goal: 5, getVal: s => s.perfectTests },
        { id: "gen_streak_day_2", name: "Días Seguidos 2", desc: "Mantén 2 días de racha", icon: "🔥", goal: 2, getVal: s => s.streak },
        { id: "gen_streak_day_7", name: "Semana Activa", desc: "Mantén 7 días de racha", icon: "🗓️", goal: 7, getVal: s => s.streak },
        { id: "gen_streak_5", name: "Racha en Test x5", desc: "Encadena 5 aciertos en un test", icon: "⚡", goal: 1, getVal: s => (s.hasStreak5 ? 1 : 0) },
        { id: "gen_review_1", name: "Corrector", desc: "Completa 1 Repaso de Errores", icon: "🔄", goal: 1, getVal: s => s.reviewRuns },
        { id: "gen_audio_10", name: "Oído Atento", desc: "Escucha 10 pronunciaciones", icon: "🔊", goal: 10, getVal: s => s.audioPlays },
        { id: "gen_goal_3", name: "Meta Cumplida x3", desc: "Cumple tu meta diaria 3 veces", icon: "🎯", goal: 3, getVal: s => s.dailyGoalHits }
      ];
      special.forEach(sp => general.push({ ...sp, category: "general" }));

      const perTopic = [];
      TOPICS_META.forEach(topic => {
        TOPIC_ACHIEVEMENT_TEMPLATES.forEach(tpl => {
          perTopic.push({
            id: `topic_${topic.id}_${tpl.suffix}`,
            category: topic.id,
            name: `${topic.label}: ${tpl.name}`,
            desc: `${tpl.desc} en ${topic.label}`,
            icon: topic.icon,
            goal: tpl.goal,
            getVal: s => (s.topicStats[topic.stateKey]?.[tpl.metric] || 0)
          });
        });
      });

      return [...general, ...perTopic];
    }

    var ACHIEVEMENTS_CATALOG = buildAchievementsCatalog();

    /* ==========================================================================
       3. SONIDOS DE APOYO (WEB AUDIO API) Y CONFETI
       ========================================================================== */

window.PlayLearnGoData = Object.freeze({
  DEFAULT_VERBS,
  DEFAULT_EXERCISES,
  TOPICS_META,
  TOPIC_ACHIEVEMENT_TEMPLATES,
  ACHIEVEMENTS_CATALOG
});
