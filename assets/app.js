/* Alignment Pro 2 — Editorial edition
   Language toggle, live open/closed status (America/New_York),
   "Check my case" symptom checker, scroll-driven toe diagram, reveals. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var WA_BASE = "https://wa.me/17729850085";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Spanish dictionary (EN is read from the DOM) ---------------- */
  var ES = {
    "skip": "Saltar a la revisión de su caso",
    "nav.check": "Revise su caso",
    "hero.checklink": "¿No sabe qué es? Revise su caso primero →",
    "nav.signs": "Las señales",
    "nav.measure": "La medición",
    "nav.services": "Servicios",
    "nav.reviews": "Reseñas",
    "nav.visit": "Visítenos",
    "hero.caption": "En el elevador de alineación JohnBean, en el taller.",
    "hero.folio": "Alignment Pro 2 — Port St. Lucie, Florida",
    "hero.title": "Su carro le avisa lo que anda mal, antes de que le cueste las <em>llantas</em>.",
    "hero.lede": "Alineación y cuidado de ruedas sin cita. Sin vueltas: usted llega, medimos y lo dejamos derecho.",
    "fact.price.k": "Alineación normal",
    "fact.walkin.k": "Cómo funciona",
    "fact.walkin.v": "Solo sin cita",
    "fact.status.k": "Ahora mismo",
    "fact.reviews": "reseñas",
    "fact.google.note": "Según Google el 16 de diciembre de 2026",
    "cta.call": "Llamar al",
    "cta.whatsapp": "Escribir por WhatsApp",
    "cta.directions": "Cómo llegar",
    "status.default": "Abierto lun–vie, 9 AM–5 PM (hora del Este)",
    "signs.folio": "Capítulo uno — Las señales",
    "signs.folio.r": "Lo que el carro está diciendo",
    "signs.title": "El carro habla <em>primero</em>.",
    "signs.lede": "Un jalón. Una vibración. Un volante que no queda derecho. No son mañas: son medidas esperando hacerse, y si se dejan pasar, se comen las llantas.",
    "signs.note": "Toque una señal para revisar su caso más abajo.",
    "signs.caption": "Arriba en el elevador, donde se leen las señales.",
    "sym.pulling": "Jala hacia un lado",
    "sym.pulling.d": "Usted corrige el volante todo el tiempo solo para ir derecho.",
    "sym.crooked": "Volante descentrado",
    "sym.crooked.d": "Camino recto, volante torcido.",
    "sym.wear": "Desgaste disparejo de las llantas",
    "sym.wear.d": "Un borde de la banda de rodadura se gasta más rápido que el resto.",
    "sym.vibration": "Vibración al manejar",
    "sym.vibration.d": "Un temblor que se siente en el volante o en el asiento.",
    "sym.brakes": "Ruido o sensación rara en los frenos",
    "sym.brakes.d": "Chillido, roce o un pedal que no se siente bien.",
    "sym.flat": "Una llanta ponchada",
    "sym.flat.d": "Desinflada, con fuga o que no retiene aire.",
    "sym.rim": "Un rin doblado",
    "sym.rim.d": "Daño de bache, revisado caso por caso.",
    "measure.folio": "Capítulo dos — La medición",
    "measure.folio.r": "Máquina de alineación JohnBean",
    "measure.title": "Después medimos. <em>Nada</em> se adivina.",
    "measure.lede": "Su carro sube al elevador de alineación JohnBean y la máquina lee el ángulo de cada rueda. Lo que digan los números decide el siguiente paso: no una corazonada ni un discurso de ventas.",
    "measure.steps": "Señal, después medición, después corrección — en ese orden, siempre.",
    "measure.readout": "Convergencia delantera",
    "measure.state.done": "Derecho",
    "measure.note": "Siga bajando y vea cómo las ruedas se alinean.",
    "check.folio": "Capítulo tres — La corrección",
    "check.folio.r": "Antes de venir",
    "check.title": "Revise su caso <em>antes</em> de venir.",
    "check.q1": "¿Qué está haciendo su carro?",
    "check.q2": "¿Qué vehículo maneja?",
    "chk.flat": "Llanta ponchada",
    "chk.bentrim": "Rin doblado",
    "chk.oil": "Servicio de aceite",
    "chk.other": "Otra cosa",
    "veh.car": "Carro / SUV",
    "veh.ev": "Vehículo eléctrico",
    "veh.truck": "Camioneta / caso especial",
    "result.kicker": "El servicio probable",
    "result.default.t": "Dos toques, una respuesta directa.",
    "result.default.b": "Elija una señal y un vehículo, y le diremos el servicio probable y el siguiente paso.",
    "result.wa": "Continuar por WhatsApp",
    "result.photo": "También puede enviar una foto de la llanta o del rin por WhatsApp: el asistente del taller puede revisarla con usted y ayudarle a decidir el siguiente paso. Una foto inicia la conversación; no es un diagnóstico.",
    "services.folio": "El índice — Servicios",
    "services.folio.r": "La lista completa",
    "services.title": "Seis servicios. <em>Nada</em> más, nada menos.",
    "svc.alignment.n": "Alineación",
    "svc.balance.n": "Balanceo",
    "svc.brakes.n": "Frenos",
    "svc.oil.n": "Cambio de aceite",
    "svc.flat.n": "Reparación de ponchadura",
    "svc.wheel.n": "Reparación de rin",
    "svc.alignment.b": "Las ruedas se miden en la máquina JohnBean y se ajustan para que el carro vaya derecho y las llantas se gasten parejo.",
    "svc.alignment.p": "Alineación normal: $100. Vehículos eléctricos, camionetas y casos especiales: pida precio.",
    "svc.balance.b": "Se colocan los contrapesos en la balanceadora para que la rueda gire suave, sin vibración cuando el camino se abre.",
    "svc.brakes.b": "¿Chillido, roce o un pedal que se siente raro? Tráigalo y lo revisamos como se debe.",
    "svc.oil.b": "Servicio rutinario de aceite y filtro para carros, SUV y camionetas: el trabajo silencioso que protege todo lo demás.",
    "svc.flat.b": "Una ponchadura no necesita cita. Si la llanta retiene aire, llegue y la revisamos; si no, escriba primero al taller para definir el mejor siguiente paso.",
    "svc.wheel.b": "El trabajo en rines doblados depende del rin y del carro: envíe una foto o llegue al taller y le diremos con honestidad qué se puede hacer. No reparamos rines rotos ni reemplazamos piezas aftermarket.",
    "svc.ask": "Preguntar por WhatsApp",
    "reviews.folio": "En sus palabras",
    "reviews.read": "Leerlas en Google",
    "reviews.title": "5.0 en Google, <em>en sus palabras</em>.",
    "reviews.meta": "166 reseñas, según Google el 16 de diciembre de 2026.",
    "rev1.q": "“Servicio increíble; subir un F-450 a la rampa de alineación no es un logro fácil.”",
    "rev2.q": "“¡Tuve una experiencia excelente! Todos fueron muy amables y todo el proceso de alineación fue rápido y fácil.”",
    "review.tag": "Traducción de la reseña en Google",
    "visit.folio": "La visita",
    "visit.folio.r": "Port St. Lucie, Florida",
    "visit.title": "Solo llegue. Ese es todo el <em>sistema</em>.",
    "visit.lede": "Sin citas y sin formularios previos. Pase en horario de atención y atendemos los carros en el orden en que llegan.",
    "visit.caption": "El taller, en SW Hayworth Ave.",
    "visit.address.k": "Dirección",
    "visit.hours.k": "Horario",
    "visit.pay.k": "Pago",
    "visit.pay.v": "Efectivo, tarjeta y Zelle",
    "visit.contact.k": "Contacto",
    "hours.week": "Lunes a viernes",
    "hours.sat": "Sábado",
    "hours.sun": "Domingo",
    "hours.closed": "Cerrado",
    "hours.holidays": "También cerramos el 25 de diciembre y el 1 de enero.",
    "hours.et": "(hora del Este)",
    "faq.folio": "Preguntas, respondidas directo",
    "faq.title": "Antes de que <em>pregunte</em>.",
    "faq1.q": "¿Necesito una cita?",
    "faq1.a": "No. Alignment Pro 2 atiende solo sin cita, en orden de llegada, de lunes a viernes de 9:00 AM a 5:00 PM.",
    "faq2.q": "¿Cuánto cuesta una alineación?",
    "faq2.a": "Una alineación normal cuesta $100. Los vehículos eléctricos, las camionetas y los casos especiales se cotizan por vehículo: escríbanos por WhatsApp y le damos el precio del suyo.",
    "faq3.q": "Manejo un vehículo eléctrico o una camioneta. ¿Pueden alinearlo?",
    "faq3.a": "Pregúntenos primero por WhatsApp indicando su vehículo y le daremos el precio. Después solo llegue: tampoco necesita cita.",
    "faq4.q": "¿Pueden arreglar un rin doblado?",
    "faq4.a": "Depende del rin y del carro. Envíe una foto por WhatsApp o traiga el carro y le diremos qué se puede hacer. No reparamos rines rotos ni reemplazamos piezas aftermarket.",
    "faq5.q": "¿Cómo puedo pagar?",
    "faq5.a": "En efectivo, con tarjeta o por Zelle.",
    "faq6.q": "¿Dónde están y cuándo cierran?",
    "faq6.a": "2062 SW Hayworth Ave, Port St. Lucie, FL 34953. Abrimos de lunes a viernes, de 9:00 AM a 5:00 PM, hora del Este. Cerramos sábados, domingos, el 25 de diciembre y el 1 de enero.",
    "footer.follow": "Síganos",
    "footer.rights": "Todos los derechos reservados.",
    "bar.call": "Llamar",
    "bar.directions": "Cómo llegar"
  };

  /* Capture EN strings from the DOM so the toggle is fully reversible. */
  var EN = {};
  function capture(dict, attr, htmlMode) {
    document.querySelectorAll("[" + attr + "]").forEach(function (el) {
      var key = el.getAttribute(attr);
      if (!(key in dict)) dict[key] = htmlMode ? el.innerHTML : el.textContent;
    });
  }
  capture(EN, "data-i18n", false);
  capture(EN, "data-i18n-html", true);

  var lang = "en";
  try { lang = localStorage.getItem("ap2-lang") || ""; } catch (e) { lang = ""; }
  if (!lang) {
    /* First visit: honor the browser language instead of defaulting to EN. */
    var nav = (navigator.language || "en").toLowerCase();
    lang = nav.indexOf("es") === 0 ? "es" : "en";
  }
  if (lang !== "es") lang = "en";

  function applyLang(next) {
    lang = next;
    var dict = lang === "es" ? ES : EN;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      var active = b.getAttribute("data-setlang") === lang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    /* Service WhatsApp links follow the language too. */
    document.querySelectorAll(".svc-wa").forEach(function (a) {
      var msg = a.getAttribute(lang === "es" ? "data-wa-msg-es" : "data-wa-msg-en");
      if (msg) a.href = WA_BASE + "?text=" + encodeURIComponent(msg);
    });
    /* Generic WhatsApp links (hero, action bar) carry a pre-filled greeting
       in the active language — never a bare wa.me link. */
    var generic = lang === "es"
      ? "Hola, Alignment Pro 2. Tengo una pregunta sobre mi carro."
      : "Hi Alignment Pro 2, I have a question about my car.";
    document.querySelectorAll("[data-wa-generic]").forEach(function (a) {
      a.href = WA_BASE + "?text=" + encodeURIComponent(generic);
    });
    try { localStorage.setItem("ap2-lang", lang); } catch (e) {}
    updateStatus();
    renderResult();
  }
  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-setlang")); });
  });

  /* ---------------- Live open / closed (America/New_York) ---------------- */
  function shopNow() {
    var parts = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", weekday: "short", month: "numeric",
      day: "numeric", hour: "numeric", hour12: false
    }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    return {
      weekday: parts.weekday,
      month: parseInt(parts.month, 10),
      day: parseInt(parts.day, 10),
      hour: parseInt(parts.hour, 10) % 24
    };
  }
  function updateStatus() {
    var n = shopNow();
    var holiday = (n.month === 12 && n.day === 25) || (n.month === 1 && n.day === 1);
    var weekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(n.weekday) !== -1;
    var open = !holiday && weekday && n.hour >= 9 && n.hour < 17;
    var text;
    if (lang === "es") {
      text = holiday ? "Cerrado hoy por día festivo"
        : open ? "Abierto ahora — puede llegar hasta las 5:00 PM"
        : "Cerrado ahora — abrimos de lunes a viernes, 9 AM–5 PM";
    } else {
      text = holiday ? "Closed today for the holiday"
        : open ? "Open now — walk in until 5:00 PM"
        : "Closed now — open Mon–Fri, 9 AM–5 PM";
    }
    document.querySelectorAll(".status").forEach(function (s) {
      s.classList.toggle("is-open", open);
      s.classList.toggle("is-closed", !open);
      var t = s.querySelector(".status-text");
      if (t) t.textContent = text;
    });
  }

  /* ---------------- Check my case ---------------- */
  var SYMPTOM_SERVICE = {
    pulling: "alignment", crooked: "alignment", wear: "alignment",
    vibration: "balance", brakes: "brakes", flat: "flatfix",
    bentrim: "wheelrepair", oil: "oil", other: "other"
  };
  var COPY = {
    en: {
      needBoth: "Pick a sign and a vehicle, and we will tell you the likely service and the next step.",
      needVehicle: "Now pick what you drive, and we will finish the answer.",
      needSymptom: "Now pick what the car is doing, and we will finish the answer.",
      services: {
        alignment: { name: "Alignment", body: "Those signs point to the wheel angles being out of line. The fix starts with a measurement on the JohnBean machine — then the correction." },
        balance: { name: "Balance", body: "A shake that grows with speed usually lives in the wheel balance. The wheel goes on the balancing machine and gets weighted until it rolls true." },
        brakes: { name: "Brakes", body: "Brake noise, or a pedal that feels wrong, should be looked at in person. Bring the car in during hours and the shop will take a proper look." },
        flatfix: { name: "Flat Fix", body: "If the tire holds air, roll in — no appointment needed — and the tire gets checked. If it does not hold air, message the shop first for the best next step." },
        wheelrepair: { name: "Wheel Repair", body: "Bent-rim work depends on the wheel and the car. Send a photo on WhatsApp and the shop will tell you honestly what is possible. Broken rims are not repaired, and aftermarket parts are not replaced." },
        oil: { name: "Oil Change", body: "Routine oil and filter service. Walk in any weekday during hours — first come, first served, like everything here." },
        other: { name: "A conversation first", body: "Tell the shop what you are hearing or feeling — on WhatsApp or in person — and they will point you to the right service." }
      },
      price100: "$100 — the flat price for a normal alignment.",
      priceAsk: "Price depends on the vehicle — ask on WhatsApp and the shop will quote yours.",
      priceQuoted: "Price is quoted by the shop — ask on WhatsApp.",
      likely: "Likely service",
      waMsg: function (s, v, svc) {
        return "Hi Alignment Pro 2, I used the case checker on your website. What the car is doing: " + s +
          ". What I drive: " + v + ". Likely service: " + svc + ". Can I come in today?";
      },
      symptoms: { pulling: "Pulling to one side", crooked: "Steering wheel off-center", wear: "Uneven tire wear", vibration: "Vibration at speed", flat: "Flat tire", brakes: "Brake noise or feel", bentrim: "Bent rim", oil: "Oil service", other: "Something else" },
      vehicles: { car: "Car / SUV", ev: "Electric vehicle", truck: "Truck / special case" }
    },
    es: {
      needBoth: "Elija una señal y un vehículo, y le diremos el servicio probable y el siguiente paso.",
      needVehicle: "Ahora elija qué vehículo maneja y completamos la respuesta.",
      needSymptom: "Ahora elija qué está haciendo su carro y completamos la respuesta.",
      services: {
        alignment: { name: "Alineación", body: "Esas señales apuntan a que los ángulos de las ruedas están fuera de línea. La corrección empieza con una medición en la máquina JohnBean." },
        balance: { name: "Balanceo", body: "Una vibración que crece con la velocidad suele estar en el balanceo de la rueda. La rueda va a la balanceadora y se le colocan contrapesos hasta que gire suave." },
        brakes: { name: "Frenos", body: "Un ruido en los frenos, o un pedal que se siente raro, debe revisarse en persona. Traiga el carro en horario de atención y el taller lo revisará como se debe." },
        flatfix: { name: "Reparación de ponchadura", body: "Si la llanta retiene aire, llegue sin cita y la revisamos. Si no retiene aire, escriba primero al taller para definir el mejor siguiente paso." },
        wheelrepair: { name: "Reparación de rin", body: "El trabajo en rines doblados depende del rin y del carro. Envíe una foto por WhatsApp y el taller le dirá con honestidad qué se puede hacer. No se reparan rines rotos ni se reemplazan piezas aftermarket." },
        oil: { name: "Cambio de aceite", body: "Servicio rutinario de aceite y filtro. Llegue cualquier día entre semana en horario de atención: en orden de llegada, como todo aquí." },
        other: { name: "Primero, una conversación", body: "Cuéntele al taller qué escucha o qué siente — por WhatsApp o en persona — y le indicarán el servicio correcto." }
      },
      price100: "$100 — el precio fijo de una alineación normal.",
      priceAsk: "El precio depende del vehículo: pregunte por WhatsApp y el taller le cotiza el suyo.",
      priceQuoted: "El precio lo cotiza el taller: pregunte por WhatsApp.",
      likely: "Servicio probable",
      waMsg: function (s, v, svc) {
        return "Hola, Alignment Pro 2. Usé la revisión de casos de su página web. Lo que hace mi carro: " + s +
          ". Lo que manejo: " + v + ". Servicio probable: " + svc + ". ¿Puedo llegar hoy?";
      },
      symptoms: { pulling: "Jala hacia un lado", crooked: "Volante descentrado", wear: "Desgaste disparejo de las llantas", vibration: "Vibración al manejar", flat: "Llanta ponchada", brakes: "Ruido o sensación rara en los frenos", bentrim: "Rin doblado", oil: "Servicio de aceite", other: "Otra cosa" },
      vehicles: { car: "Carro / SUV", ev: "Vehículo eléctrico", truck: "Camioneta / caso especial" }
    }
  };

  var state = { symptom: null, vehicle: null };
  var resultTitle = document.getElementById("resultTitle");
  var resultBody = document.getElementById("resultBody");
  var resultPrice = document.getElementById("resultPrice");
  var resultWa = document.getElementById("resultWa");

  function renderResult() {
    if (!resultTitle) return;
    var c = COPY[lang];
    if (!state.symptom || !state.vehicle) {
      resultTitle.textContent = (lang === "es" ? ES : EN)["result.default.t"];
      resultBody.textContent = !state.symptom && !state.vehicle ? c.needBoth
        : !state.vehicle ? c.needVehicle : c.needSymptom;
      resultPrice.textContent = "";
      /* Never leave the result CTA pointing at a bare wa.me link: with a
         symptom chosen, pre-fill the message with what we already know. */
      if (state.symptom) {
        var partial = lang === "es"
          ? "Hola, Alignment Pro 2. Usé la revisión de casos de su página web. Lo que hace mi carro: " + c.symptoms[state.symptom] + "."
          : "Hi Alignment Pro 2, I used the case checker on your website. What the car is doing: " + c.symptoms[state.symptom] + ".";
        resultWa.href = WA_BASE + "?text=" + encodeURIComponent(partial);
      } else {
        resultWa.href = WA_BASE + "?text=" + encodeURIComponent(
          lang === "es" ? "Hola, Alignment Pro 2. Tengo una pregunta sobre mi carro."
                        : "Hi Alignment Pro 2, I have a question about my car.");
      }
      return;
    }
    var svcKey = SYMPTOM_SERVICE[state.symptom];
    var svc = c.services[svcKey];
    resultTitle.textContent = c.likely + ": " + svc.name;
    resultBody.textContent = svc.body;
    if (svcKey === "alignment" && state.vehicle === "car") resultPrice.textContent = c.price100;
    else if (svcKey === "alignment") resultPrice.textContent = c.priceAsk;
    else resultPrice.textContent = c.priceQuoted;
    resultWa.href = WA_BASE + "?text=" + encodeURIComponent(
      c.waMsg(c.symptoms[state.symptom], c.vehicles[state.vehicle], svc.name));
    /* On stacked (mobile) layouts the result sits below the form: bring a
       completed answer into view if it is off-screen. Desktop keeps the
       sticky panel, which is already visible. */
    var panel = document.getElementById("checkResult");
    if (panel && window.innerWidth < 1020) {
      var r = panel.getBoundingClientRect();
      if (r.top > window.innerHeight || r.bottom < 0) {
        panel.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
      }
    }
  }

  function wireChips(containerId, attr, key) {
    var box = document.getElementById(containerId);
    if (!box) return;
    box.querySelectorAll(".chip").forEach(function (chip) {
      chip.setAttribute("aria-pressed", "false");
      chip.addEventListener("click", function () {
        box.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        state[key] = chip.getAttribute(attr);
        renderResult();
      });
    });
  }
  wireChips("symptomChips", "data-symptom", "symptom");
  wireChips("vehicleChips", "data-vehicle", "vehicle");

  /* Symptom index rows preselect the checker and scroll to it. */
  document.querySelectorAll("[data-goto-checker]").forEach(function (row) {
    row.addEventListener("click", function () {
      var sym = row.getAttribute("data-symptom");
      var chip = document.querySelector('#symptomChips .chip[data-symptom="' + sym + '"]');
      if (chip) chip.click();
      var target = document.getElementById("check");
      if (target) target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    });
  });

  /* ---------------- Scroll-driven toe diagram ---------------- */
  var diagram = document.querySelector(".diagram");
  var toeValue = document.getElementById("toeValue");
  var toeState = document.getElementById("toeState");
  var toeL = document.querySelector(".toe-l");
  var toeR = document.querySelector(".toe-r");
  var MAX_TOE = 1.84, MAX_ROT = 7;
  function setDiagram(p) {
    var angle = MAX_TOE * (1 - p);
    diagram.style.setProperty("--toe-rot", (MAX_ROT * (1 - p)).toFixed(2) + "deg");
    if (toeL) toeL.setAttribute("x2", (209 + 53 * (1 - p)).toFixed(1));
    if (toeR) toeR.setAttribute("x2", (411 - 53 * (1 - p)).toFixed(1));
    if (toeValue) {
      toeValue.textContent = angle.toFixed(2) + "°";
      toeValue.classList.toggle("done", p >= 0.999);
    }
    if (toeState) {
      toeState.textContent = p >= 0.999
        ? (lang === "es" ? "Derecho" : "Set straight")
        : (lang === "es" ? "Fuera de línea" : "Out of line");
    }
  }
  if (diagram && !reduced) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var r = diagram.getBoundingClientRect();
        var vh = window.innerHeight || 900;
        var p = (vh * 0.88 - r.top) / (vh * 0.72);
        p = Math.max(0, Math.min(1, p));
        setDiagram(p);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  } else if (diagram) {
    setDiagram(1);
  }

  /* ---------------- Reveals (varied, motion-safe) ---------------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    /* Content is hidden (html.rv CSS) only from this line on — i.e. only
       when this script actually runs and the observer exists. If the JS
       fails anywhere above, nothing is ever hidden. */
    document.documentElement.classList.add("rv");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- misc ---------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  applyLang(lang);
  updateStatus();
  setInterval(updateStatus, 60000);
})();
