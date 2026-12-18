(function () {
  var MAPA_ACCENTS = {
    a: ["à"],
    e: ["è", "é"],
    i: ["í"],
    o: ["ò", "ó"],
    u: ["ú"],
    A: ["À"],
    E: ["È", "É"],
    I: ["Í"],
    O: ["Ò", "Ó"],
    U: ["Ú"]
  };

  // 48 exercicis en valencià: regles generals (28) + casos específics amb context (20)
  var BANC_ACCENTUACIO = [
    // --- AGUDES (8) ---
    { base: "cafe", correcta: "cafè", categoria: "general", regla: "Paraula aguda acabada en vocal: porta accent obert (cafè)." },
    { base: "camio", correcta: "camió", categoria: "general", regla: "Paraula aguda acabada en vocal: porta accent tancat (camió)." },
    { base: "tambe", correcta: "també", categoria: "general", regla: "Paraula aguda acabada en vocal: porta accent tancat (també)." },
    { base: "parer", correcta: "parer", categoria: "general", regla: "Paraula aguda acabada en -r (no és vocal, vocal+s, -en ni -in): no porta accent." },
    { base: "enten", correcta: "entén", categoria: "general", regla: "Paraula aguda acabada en -en: porta accent tancat (entén)." },
    { base: "pais", correcta: "país", categoria: "general", regla: "Paraula aguda acabada en vocal + s: porta accent (país)." },
    { base: "amic", correcta: "amic", categoria: "general", regla: "Paraula aguda acabada en -c: no porta accent." },
    { base: "canço", correcta: "cançó", categoria: "general", regla: "Paraula aguda acabada en vocal: porta accent tancat (cançó)." },

    // --- PLANES (12) ---
    { base: "facil", correcta: "fàcil", categoria: "general", regla: "Paraula plana acabada en -l: porta accent (fàcil)." },
    { base: "comic", correcta: "còmic", categoria: "general", regla: "Paraula plana acabada en -c: porta accent obert (còmic)." },
    { base: "examen", correcta: "examen", categoria: "general", regla: "Paraula plana acabada en -en: en valencià NO porta accent (sí en plural: exàmens)." },
    { base: "llibre", correcta: "llibre", categoria: "general", regla: "Paraula plana acabada en vocal: no porta accent." },
    { base: "manec", correcta: "mànec", categoria: "general", regla: "Paraula plana acabada en -c: porta accent (mànec)." },
    { base: "princep", correcta: "príncep", categoria: "general", regla: "Paraula plana acabada en -p: porta accent (príncep)." },
    { base: "jove", correcta: "jove", categoria: "general", regla: "Paraula plana acabada en vocal: no porta accent." },
    { base: "cantir", correcta: "càntir", categoria: "general", regla: "Paraula plana acabada en -r: porta accent (càntir)." },
    { base: "origen", correcta: "origen", categoria: "general", regla: "Paraula plana acabada en -en: no porta accent." },
    { base: "telefon", correcta: "telèfon", categoria: "general", regla: "Paraula plana acabada en -on (no en -en/-in): porta accent obert (telèfon)." },
    { base: "llapis", correcta: "llapis", categoria: "general", regla: "Paraula plana acabada en vocal + s (-is): no porta accent en valencià." },
    { base: "mobil", correcta: "mòbil", categoria: "general", regla: "Paraula plana acabada en -l: porta accent obert (mòbil)." },

    // --- ESDRÚIXOLES (8) ---
    { base: "musica", correcta: "música", categoria: "general", regla: "Paraula esdrúixola: sempre porta accent (música)." },
    { base: "pagina", correcta: "pàgina", categoria: "general", regla: "Paraula esdrúixola: sempre porta accent (pàgina)." },
    { base: "historia", correcta: "història", categoria: "general", regla: "Paraula esdrúixola: sempre porta accent obert en la o (història)." },
    { base: "Valencia", correcta: "València", categoria: "general", regla: "Paraula esdrúixola: sempre porta accent obert en la e (València)." },
    { base: "ciencia", correcta: "ciència", categoria: "general", regla: "Paraula esdrúixola: sempre porta accent obert en la e (ciència)." },
    { base: "maquina", correcta: "màquina", categoria: "general", regla: "Paraula esdrúixola: sempre porta accent (màquina)." },
    { base: "fabrica", correcta: "fàbrica", categoria: "general", regla: "Paraula esdrúixola: sempre porta accent (fàbrica)." },
    { base: "esglesia", correcta: "església", categoria: "general", regla: "Paraula esdrúixola: porta accent tancat en la e (església)." },

    // --- DIACRÍTICS AMB CONTEXT (12) ---
    { base: "be", correcta: "bé", frase: "Has resolt l'exercici molt _____.", categoria: "especial", regla: "Accent diacrític: «bé» porta accent quan és adverbi de manera." },
    { base: "es", correcta: "és", frase: "Aquesta motxilla _____ de la meua germana.", categoria: "especial", regla: "Accent diacrític: «és» porta accent perquè és del verb «ser»." },
    { base: "es", correcta: "es", frase: "El xiquet _____ posa l'abric abans d'eixir.", categoria: "especial", regla: "Sense accent: «es» és pronom feble." },
    { base: "mes", correcta: "més", frase: "Necessite _____ temps per a repassar el tema.", categoria: "especial", regla: "Accent diacrític: «més» porta accent quan indica quantitat." },
    { base: "mes", correcta: "mes", frase: "El _____ d'octubre comencen les pluges.", categoria: "especial", regla: "Sense accent: «mes» significa període de l'any." },
    { base: "mon", correcta: "món", frase: "Volen fer la volta al _____ en vaixell.", categoria: "especial", regla: "Accent diacrític: «món» porta accent quan significa univers o Terra." },
    { base: "pel", correcta: "pèl", frase: "Aquest gat té el _____ molt suau.", categoria: "especial", regla: "Accent diacrític: «pèl» porta accent quan significa cabell o borrissol." },
    { base: "pel", correcta: "pel", frase: "Caminàvem _____ camí del bosc.", categoria: "especial", regla: "Sense accent: «pel» és la contracció de «per + el»." },
    { base: "te", correcta: "té", frase: "La meua amiga _____ un quadern nou.", categoria: "especial", regla: "Accent diacrític: «té» porta accent quan és del verb «tenir»." },
    { base: "te", correcta: "te", frase: "Prefereix prendre una tassa de _____ calent.", categoria: "especial", regla: "Sense accent: en valencià la infusió «te» s'escriu sense accent." },
    { base: "son", correcta: "són", frase: "Aquests apunts _____ molt útils.", categoria: "especial", regla: "Accent diacrític: «són» porta accent quan és del verb «ser»." },
    { base: "son", correcta: "son", frase: "Tinc tanta _____ que me'n vaig a dormir.", categoria: "especial", regla: "Sense accent: «son» significa ganes de dormir." },

    // --- INTERROGATIUS I ADVERBIS EN -MENT (8) ---
    { base: "que", correcta: "què", frase: "¿_____ estàs llegint aquesta setmana?", categoria: "especial", regla: "Porta accent diacrític perquè «què» és un interrogatiu tònic." },
    { base: "que", correcta: "que", frase: "El llibre _____ em vas deixar és genial.", categoria: "especial", regla: "Sense accent: «que» funciona ací com a relatiu àton." },
    { base: "on", correcta: "on", frase: "¿_____ has deixat les claus de casa?", categoria: "especial", regla: "Sense accent: en valencià els interrogatius «on, com, quan, qui» no porten accent." },
    { base: "com", correcta: "com", frase: "Explica'm _____ has resolt aquest problema.", categoria: "especial", regla: "Sense accent: en valencià «com» no s'accentua mai." },
    { base: "quan", correcta: "quan", frase: "Digues-me _____ comença el partit.", categoria: "especial", regla: "Sense accent: en valencià «quan» no porta accent ni en preguntes." },
    { base: "facilment", correcta: "fàcilment", frase: "Va entendre la lliçó _____ gràcies a l'esquema.", categoria: "especial", regla: "Adverbi en -ment: conserva l'accent de l'adjectiu «fàcil» (fàcilment)." },
    { base: "rapidament", correcta: "ràpidament", frase: "Vam recollir la taula _____ abans de marxar.", categoria: "especial", regla: "Adverbi en -ment: conserva l'accent de «ràpida» (ràpidament)." },
    { base: "dolçament", correcta: "dolçament", frase: "La melodia sonava _____ per tota la sala.", categoria: "especial", regla: "Adverbi en -ment: «dolça» no porta accent, així que «dolçament» tampoc." }
  ];

  var modo = "todos";
  var cola = [];
  var actual = null;
  var seleccion = null;
  var respondido = false;
  var aciertos = 0;
  var intentos = 0;

  var elModeBtns = document.querySelectorAll(".quiz-mode-btn");
  var elScore = document.getElementById("quiz-score");
  var elPromptBadge = document.getElementById("quiz-prompt-badge");
  var elTextBox = document.getElementById("quiz-text-box");
  var elOptions = document.getElementById("quiz-options");
  var elCheckBtn = document.getElementById("quiz-check-btn");
  var elNextBtn = document.getElementById("quiz-next-btn");
  var elFeedback = document.getElementById("quiz-feedback");

  if (!elTextBox || !elOptions) return;

  function barajar(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function generarOpciones(base) {
    var opciones = [{ valor: base, etiqueta: "Sense accent (" + base + ")" }];
    for (var i = 0; i < base.length; i++) {
      var ch = base[i];
      if (MAPA_ACCENTS[ch]) {
        MAPA_ACCENTS[ch].forEach(function (accented) {
          var form = base.slice(0, i) + accented + base.slice(i + 1);
          opciones.push({ valor: form, etiqueta: form });
        });
      }
    }
    return opciones;
  }

  function reconstruirCola() {
    var filtrados = BANC_ACCENTUACIO.filter(function (item) {
      if (modo === "general") return item.categoria === "general";
      if (modo === "especial") return item.categoria === "especial";
      return true;
    });
    cola = barajar(filtrados);
  }

  function actualizarMarcador() {
    if (elScore) {
      elScore.textContent = "Encerts: " + aciertos + " / " + intentos;
    }
  }

  function renderEnunciado(mostrarSolucio) {
    if (actual.frase) {
      var reemplaç = mostrarSolucio
        ? '<mark class="hl-0">' + actual.correcta + "</mark>"
        : '<mark class="hl-1">' + actual.base + "</mark>";
      elTextBox.innerHTML = actual.frase.replace("_____", reemplaç);
    } else {
      elTextBox.innerHTML = mostrarSolucio
        ? 'Paraula correcta: <mark class="hl-0">' + actual.correcta + "</mark>"
        : "Paraula per a accentuar: <strong>" + actual.base + "</strong>";
    }
  }

  function renderOpciones() {
    elOptions.innerHTML = "";
    var opciones = generarOpciones(actual.base);
    opciones.forEach(function (op) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = op.etiqueta;

      if (seleccion === op.valor) {
        btn.classList.add("is-selected");
      }

      if (respondido) {
        btn.disabled = true;
        if (op.valor === actual.correcta) {
          btn.classList.add("is-correct");
        } else if (op.valor === seleccion) {
          btn.classList.add("is-wrong");
        }
      } else {
        btn.addEventListener("click", function () {
          seleccion = op.valor;
          renderOpciones();
          elCheckBtn.disabled = false;
        });
      }

      elOptions.appendChild(btn);
    });
  }

  function cargarSiguiente() {
    if (cola.length === 0) {
      reconstruirCola();
    }
    actual = cola.pop();
    seleccion = null;
    respondido = false;

    elPromptBadge.textContent = actual.frase
      ? "Casos específics (en context): tria la forma correcta"
      : "Regles generals: indica si porta accent i de quin tipus";

    renderEnunciado(false);

    elFeedback.hidden = true;
    elFeedback.className = "quiz-feedback";
    elFeedback.innerHTML = "";
    elCheckBtn.disabled = true;
    elCheckBtn.hidden = false;
    elNextBtn.textContent = "Saltar paraula →";

    renderOpciones();
  }

  function comprobarRespuesta() {
    if (respondido || !actual || !seleccion) return;
    respondido = true;
    intentos += 1;

    renderEnunciado(true);

    var esCorrecta = seleccion === actual.correcta;
    if (esCorrecta) {
      aciertos += 1;
    }

    elFeedback.className = "quiz-feedback " + (esCorrecta ? "is-ok" : "is-ko");
    elFeedback.innerHTML =
      '<p class="quiz-feedback-title">' +
      (esCorrecta ? "Correcte!" : "Resposta correcta: " + actual.correcta) +
      "</p><p>" +
      actual.regla +
      "</p>";
    elFeedback.hidden = false;

    elCheckBtn.hidden = true;
    elNextBtn.textContent = "Següent paraula →";

    actualizarMarcador();
    renderOpciones();
  }

  elModeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      elModeBtns.forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      modo = btn.dataset.mode || "todos";
      reconstruirCola();
      cargarSiguiente();
    });
  });

  elCheckBtn.addEventListener("click", comprobarRespuesta);
  elNextBtn.addEventListener("click", cargarSiguiente);

  reconstruirCola();
  actualizarMarcador();
  cargarSiguiente();
})();
