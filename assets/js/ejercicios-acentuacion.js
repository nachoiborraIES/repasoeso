(function () {
  var MAPA_TILDES = {
    a: "á",
    e: "é",
    i: "í",
    o: "ó",
    u: "ú",
    A: "Á",
    E: "É",
    I: "Í",
    O: "Ó",
    U: "Ú"
  };

  // 48 ejercicios: reglas generales (28) + acentos especiales con contexto (20)
  var BANCO_ACENTUACION = [
    // --- AGUDAS (8) ---
    { base: "camion", correcta: "camión", categoria: "general", regla: "Palabra aguda terminada en -n: lleva tilde (camión)." },
    { base: "reloj", correcta: "reloj", categoria: "general", regla: "Palabra aguda terminada en -j (ni vocal, ni -n, ni -s): no lleva tilde." },
    { base: "sofa", correcta: "sofá", categoria: "general", regla: "Palabra aguda terminada en vocal: lleva tilde (sofá)." },
    { base: "pared", correcta: "pared", categoria: "general", regla: "Palabra aguda terminada en -d: no lleva tilde." },
    { base: "compas", correcta: "compás", categoria: "general", regla: "Palabra aguda terminada en -s: lleva tilde (compás)." },
    { base: "cantar", correcta: "cantar", categoria: "general", regla: "Palabra aguda terminada en -r: no lleva tilde." },
    { base: "cafe", correcta: "café", categoria: "general", regla: "Palabra aguda terminada en vocal: lleva tilde (café)." },
    { base: "corazon", correcta: "corazón", categoria: "general", regla: "Palabra aguda terminada en -n: lleva tilde (corazón)." },

    // --- LLANAS (8) ---
    { base: "arbol", correcta: "árbol", categoria: "general", regla: "Palabra llana terminada en -l (no es vocal, -n ni -s): lleva tilde (árbol)." },
    { base: "casa", correcta: "casa", categoria: "general", regla: "Palabra llana terminada en vocal: no lleva tilde." },
    { base: "lapiz", correcta: "lápiz", categoria: "general", regla: "Palabra llana terminada en -z: lleva tilde (lápiz)." },
    { base: "lunes", correcta: "lunes", categoria: "general", regla: "Palabra llana terminada en -s: no lleva tilde." },
    { base: "cesped", correcta: "césped", categoria: "general", regla: "Palabra llana terminada en -d: lleva tilde (césped)." },
    { base: "examen", correcta: "examen", categoria: "general", regla: "Palabra llana terminada en -n: no lleva tilde (sí la lleva en plural: exámenes)." },
    { base: "azucar", correcta: "azúcar", categoria: "general", regla: "Palabra llana terminada en -r: lleva tilde (azúcar)." },
    { base: "joven", correcta: "joven", categoria: "general", regla: "Palabra llana terminada en -n: no lleva tilde (sí en plural: jóvenes)." },

    // --- ESDRÚJULAS Y SOBRESDRÚJULAS (6) ---
    { base: "musica", correcta: "música", categoria: "general", regla: "Palabra esdrújula: siempre lleva tilde (música)." },
    { base: "pajaro", correcta: "pájaro", categoria: "general", regla: "Palabra esdrújula: siempre lleva tilde (pájaro)." },
    { base: "sabado", correcta: "sábado", categoria: "general", regla: "Palabra esdrújula: siempre lleva tilde (sábado)." },
    { base: "telefono", correcta: "teléfono", categoria: "general", regla: "Palabra esdrújula: siempre lleva tilde (teléfono)." },
    { base: "digamelo", correcta: "dígamelo", categoria: "general", regla: "Palabra sobresdrújula: siempre lleva tilde (dígamelo)." },
    { base: "compramelo", correcta: "cómpramelo", categoria: "general", regla: "Palabra sobresdrújula: siempre lleva tilde (cómpramelo)." },

    // --- HIATOS (6) ---
    { base: "pais", correcta: "país", categoria: "general", regla: "Hiato de vocal abierta + vocal cerrada tónica: siempre lleva tilde (país)." },
    { base: "baul", correcta: "baúl", categoria: "general", regla: "Hiato de vocal abierta + vocal cerrada tónica: siempre lleva tilde (baúl)." },
    { base: "oido", correcta: "oído", categoria: "general", regla: "Hiato de vocal abierta + vocal cerrada tónica: siempre lleva tilde (oído)." },
    { base: "grua", correcta: "grúa", categoria: "general", regla: "Hiato de vocal cerrada tónica + vocal abierta: siempre lleva tilde (grúa)." },
    { base: "raiz", correcta: "raíz", categoria: "general", regla: "Hiato de vocal abierta + vocal cerrada tónica: siempre lleva tilde (raíz)." },
    { base: "aereo", correcta: "aéreo", categoria: "general", regla: "Esdrújula con hiato de dos vocales abiertas: sigue las reglas generales y lleva tilde (aéreo)." },

    // --- DIACRÍTICOS CON CONTEXTO (12) ---
    { base: "el", correcta: "él", frase: "_____ llegó primero a la meta.", categoria: "especial", regla: "Tilde diacrítica: «él» lleva tilde porque es pronombre personal." },
    { base: "el", correcta: "el", frase: "Pásame _____ cuaderno azul, por favor.", categoria: "especial", regla: "Sin tilde: «el» es artículo determinado." },
    { base: "tu", correcta: "tú", frase: "_____ sabes perfectamente la respuesta.", categoria: "especial", regla: "Tilde diacrítica: «tú» lleva tilde porque es pronombre personal." },
    { base: "tu", correcta: "tu", frase: "No olvides traer _____ mochila mañana.", categoria: "especial", regla: "Sin tilde: «tu» es determinante posesivo." },
    { base: "mi", correcta: "mí", frase: "Este paquete es para _____.", categoria: "especial", regla: "Tilde diacrítica: «mí» lleva tilde porque es pronombre personal." },
    { base: "te", correcta: "té", frase: "Por la tarde prefiero tomar una taza de _____.", categoria: "especial", regla: "Tilde diacrítica: «té» lleva tilde cuando se refiere a la bebida." },
    { base: "te", correcta: "te", frase: "Si terminas pronto, _____ llamo luego.", categoria: "especial", regla: "Sin tilde: «te» es pronombre personal." },
    { base: "se", correcta: "sé", frase: "Ya _____ cómo se resuelve esta ecuación.", categoria: "especial", regla: "Tilde diacrítica: «sé» lleva tilde porque corresponde al verbo «saber»." },
    { base: "de", correcta: "dé", frase: "Ojalá nos _____ tiempo a terminar el repaso.", categoria: "especial", regla: "Tilde diacrítica: «dé» lleva tilde porque es forma del verbo «dar»." },
    { base: "mas", correcta: "más", frase: "Necesito _____ tiempo para revisar el texto.", categoria: "especial", regla: "Tilde diacrítica: «más» lleva tilde cuando indica cantidad." },
    { base: "aun", correcta: "aún", frase: "El autobús _____ no ha llegado a la parada.", categoria: "especial", regla: "Tilde diacrítica: «aún» lleva tilde cuando equivale a «todavía»." },
    { base: "aun", correcta: "aun", frase: "_____ estando cansado, terminó el ejercicio.", categoria: "especial", regla: "Sin tilde: «aun» equivale a «incluso»." },

    // --- INTERROGATIVOS, EXCLAMATIVOS Y -MENTE (8) ---
    { base: "que", correcta: "qué", frase: "¿_____ libro estás leyendo esta semana?", categoria: "especial", regla: "Lleva tilde por tener valor interrogativo directo (qué)." },
    { base: "donde", correcta: "dónde", frase: "No recuerdo _____ dejé las llaves de casa.", categoria: "especial", regla: "Lleva tilde por ser interrogativa indirecta (dónde)." },
    { base: "donde", correcta: "donde", frase: "El pueblo _____ nací está junto al mar.", categoria: "especial", regla: "Sin tilde: «donde» funciona aquí como relativo, sin valor interrogativo." },
    { base: "cuando", correcta: "cuándo", frase: "Dime _____ empieza el partido del sábado.", categoria: "especial", regla: "Lleva tilde por ser interrogativa indirecta (cuándo)." },
    { base: "cuanto", correcta: "cuánto", frase: "¡_____ me alegro de volver a verte!", categoria: "especial", regla: "Lleva tilde por tener valor exclamativo (cuánto)." },
    { base: "como", correcta: "cómo", frase: "Explícame _____ has resuelto este problema.", categoria: "especial", regla: "Lleva tilde por ser interrogativa indirecta (cómo)." },
    { base: "facilmente", correcta: "fácilmente", frase: "Resolvió el ejercicio _____ gracias al esquema.", categoria: "especial", regla: "Adverbio en -mente: conserva la tilde del adjetivo «fácil» (fácilmente)." },
    { base: "dulcemente", correcta: "dulcemente", frase: "La música sonaba _____ en toda la sala.", categoria: "especial", regla: "Adverbio en -mente: el adjetivo «dulce» no lleva tilde, así que «dulcemente» tampoco." }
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
    var opciones = [{ valor: base, etiqueta: "Sin tilde (" + base + ")" }];
    for (var i = 0; i < base.length; i++) {
      var ch = base[i];
      if (MAPA_TILDES[ch]) {
        var conTilde = base.slice(0, i) + MAPA_TILDES[ch] + base.slice(i + 1);
        opciones.push({ valor: conTilde, etiqueta: conTilde });
      }
    }
    return opciones;
  }

  function reconstruirCola() {
    var filtrados = BANCO_ACENTUACION.filter(function (item) {
      if (modo === "general") return item.categoria === "general";
      if (modo === "especial") return item.categoria === "especial";
      return true;
    });
    cola = barajar(filtrados);
  }

  function actualizarMarcador() {
    if (elScore) {
      elScore.textContent = "Aciertos: " + aciertos + " / " + intentos;
    }
  }

  function renderEnunciado(mostrarSolucion) {
    if (actual.frase) {
      var reemplazo = mostrarSolucion
        ? '<mark class="hl-0">' + actual.correcta + "</mark>"
        : '<mark class="hl-1">' + actual.base + "</mark>";
      elTextBox.innerHTML = actual.frase.replace("_____", reemplazo);
    } else {
      elTextBox.innerHTML = mostrarSolucion
        ? 'Palabra correcta: <mark class="hl-0">' + actual.correcta + "</mark>"
        : 'Palabra a acentuar: <strong>' + actual.base + "</strong>";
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
      ? "Acentuación especial (en contexto): elige la forma correcta"
      : "Reglas generales: indica si lleva tilde y en qué sílaba";

    renderEnunciado(false);

    elFeedback.hidden = true;
    elFeedback.className = "quiz-feedback";
    elFeedback.innerHTML = "";
    elCheckBtn.disabled = true;
    elCheckBtn.hidden = false;
    elNextBtn.textContent = "Saltar palabra →";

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
      (esCorrecta ? "¡Correcto!" : "Respuesta correcta: " + actual.correcta) +
      "</p><p>" +
      actual.regla +
      "</p>";
    elFeedback.hidden = false;

    elCheckBtn.hidden = true;
    elNextBtn.textContent = "Siguiente palabra →";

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
