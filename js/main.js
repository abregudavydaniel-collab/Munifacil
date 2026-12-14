document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. GLOBAL: Botón A+ (Accesibilidad visual persistente)
     ========================================================= */
  const htmlEl = document.documentElement;
  const btnFont = document.getElementById("btn-font-size");

  const applyFontPref = (isLarge) => {
    htmlEl.classList.toggle("large-text", isLarge);
    if (btnFont) {
      btnFont.setAttribute("aria-pressed", String(isLarge));
      btnFont.textContent = isLarge ? "A-" : "A+";
    }
  };

  applyFontPref(localStorage.getItem("munifacil_large_text") === "true");

  if (btnFont) {
    btnFont.addEventListener("click", () => {
      const nextState = !htmlEl.classList.contains("large-text");
      localStorage.setItem("munifacil_large_text", String(nextState));
      applyFontPref(nextState);
    });
  }

  /* =========================================================
     2. GLOBAL: Modal de Transparencia ("Ver fuente oficial")
        y Control Humano ("Hablar con asesor")
     ========================================================= */
  const modal = document.getElementById("app-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const btnCloseModal = document.getElementById("btn-close-modal");
  let lastFocusedEl = null;

  const openModal = (title, htmlContent) => {
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    modal.hidden = false;
    btnCloseModal.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    if (lastFocusedEl) lastFocusedEl.focus();
  };

  if (btnCloseModal) {
    btnCloseModal.addEventListener("click", closeModal);
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  document.querySelectorAll(".js-toggle-source").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sourceText = btn.getAttribute("data-source") || "Portal de Transparencia Municipal.";
      openModal(
        "Fuente oficial verificada",
        `<p><strong>Respaldo normativo:</strong></p>
         <p>${sourceText}</p>
         <p class="status-note">Verificado con el portal oficial de la municipalidad.</p>`
      );
    });
  });

  document.querySelectorAll(".js-open-advisor").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(
        "Hablar con un asesor humano",
        `<p>Un orientador municipal real está disponible para ayudarte paso a paso.</p>
         <ul class="simple-list">
           <li><strong>Línea gratuita:</strong> 0800-123-456 (Opción 1)</li>
           <li><strong>Atención por WhatsApp:</strong> +51 900 111 222</li>
           <li><strong>Horario:</strong> Lunes a sábado, 8:00 a 19:00</li>
         </ul>
         <p class="alert-box alert-success">Tu turno preferencial <strong>#AS-104</strong> ha sido reservado. Tiempo estimado: 2 minutos.</p>`
      );
    });
  });

  /* =========================================================
     3. PÁGINA 1 (index.html): Voz, Anti doble cobro y Traductor IA
     ========================================================= */
  const btnVoice = document.getElementById("btn-voice-sim");
  const voiceInput = document.getElementById("voice-input");
  const voiceStatus = document.getElementById("voice-status");
  const voiceForm = document.getElementById("voice-search-form");

  if (btnVoice && voiceInput && voiceStatus) {
    btnVoice.addEventListener("click", () => {
      btnVoice.setAttribute("aria-pressed", "true");
      voiceStatus.textContent = "Escuchando voz... (simulación activa)";
      setTimeout(() => {
        voiceInput.value = "Pagar arbitrios de marzo sin cobro doble";
        voiceStatus.textContent = "Texto reconocido. Puedes editarlo antes de buscar.";
        btnVoice.setAttribute("aria-pressed", "false");
        voiceInput.focus();
      }, 700);
    });

    voiceForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = voiceInput.value.trim();
      voiceStatus.textContent = query
        ? `Mostrando opciones directas para: "${query}". Revisa la tarjeta de Pago de Arbitrios abajo.`
        : "Escribe o dicta un trámite para buscar.";
    });
  }

  // Prevención de errores: deshabilitar "Pagar ahora" tras el primer clic
  const btnPagar = document.getElementById("btn-pagar-ahora");
  const pagoConfirm = document.getElementById("pago-confirmacion");

  if (btnPagar && pagoConfirm) {
    btnPagar.addEventListener("click", () => {
      btnPagar.disabled = true;
      btnPagar.setAttribute("aria-disabled", "true");
      btnPagar.textContent = "Procesando pago seguro...";

      setTimeout(() => {
        const opCode = "OP-" + Math.floor(100000 + Math.random() * 900000);
        btnPagar.textContent = "Pago confirmado (Botón bloqueado)";
        pagoConfirm.hidden = false;
        pagoConfirm.innerHTML = `<strong>Pago único exitoso.</strong> Comprobante <strong>${opCode}</strong>. El botón quedó deshabilitado para evitar cualquier doble cobro.`;
      }, 650);
    });
  }

  // Control del usuario: Corregir datos del predio
  const btnCorregirPredio = document.getElementById("btn-corregir-predio");
  const editPredioBox = document.getElementById("edit-predio-box");
  const inputPredio = document.getElementById("input-predio");
  const predioLabel = document.getElementById("predio-label");
  const btnSavePredio = document.getElementById("btn-save-predio");

  if (btnCorregirPredio && editPredioBox) {
    btnCorregirPredio.addEventListener("click", () => {
      editPredioBox.hidden = !editPredioBox.hidden;
      if (!editPredioBox.hidden) inputPredio.focus();
    });

    btnSavePredio.addEventListener("click", () => {
      if (inputPredio.value.trim()) {
        predioLabel.textContent = inputPredio.value.trim();
      }
      editPredioBox.hidden = true;
    });
  }

  // Traductor IA + Ver término oficial
  const jargonData = {
    tupa: {
      plain: "Es la lista oficial de todos los trámites que ofrece la municipalidad, con su precio exacto, requisitos y días máximos de respuesta.",
      official: "Texto Único de Procedimientos Administrativos (TUPA): documento de gestión que compendia los procedimientos administrativos y servicios prestados en exclusividad.",
      source: "TUO de la Ley N.° 27444, Art. 43 — Contenido del TUPA y Ordenanza N.° 501-2025."
    },
    zonificacion: {
      plain: "Indica qué tipo de actividad está permitida en tu dirección (por ejemplo: solo vivienda, tienda vecinal o taller).",
      official: "Instrumento técnico-normativo de gestión urbana que clasifica el suelo del distrito en zonas según su uso compatible y parámetros edificatorios.",
      source: "Ordenanza Metropolitana de Zonificación N.° 1015 y Plano de Usos de Suelo vigente."
    },
    arbitrios: {
      plain: "Pago mensual por los servicios públicos de tu barrio: recojo de basura, cuidado de parques y serenazgo.",
      official: "Tasas municipales que se pagan por la prestación o mantenimiento de un servicio público individualizado en el contribuyente.",
      source: "TUO de la Ley de Tributación Municipal (D.S. N.° 156-2004-EF), Art. 68."
    }
  };

  const jargonSelect = document.getElementById("jargon-select");
  const plainExp = document.getElementById("plain-explanation");
  const officialBox = document.getElementById("official-term-box");
  const officialText = document.getElementById("official-term-text");
  const btnOfficialTerm = document.getElementById("btn-toggle-official-term");
  const btnTranslatorSource = document.getElementById("btn-translator-source");

  if (jargonSelect && plainExp && officialText) {
    jargonSelect.addEventListener("change", () => {
      const item = jargonData[jargonSelect.value];
      plainExp.innerHTML = `<strong>En sencillo:</strong> ${item.plain}`;
      officialText.textContent = item.official;
      btnTranslatorSource.setAttribute("data-source", item.source);
    });

    btnOfficialTerm.addEventListener("click", () => {
      const isHidden = officialBox.hidden;
      officialBox.hidden = !isHidden;
      btnOfficialTerm.setAttribute("aria-expanded", String(isHidden));
      btnOfficialTerm.textContent = isHidden ? "Ocultar término oficial" : "Ver término oficial";
    });
  }

  /* =========================================================
     4. PÁGINA 2 (emprendedores.html): Bloqueo Defensa Civil,
        Corregir datos, Asistente IA y Privacidad ON/OFF
     ========================================================= */
  const chkDefensa = document.getElementById("chk-defensa-civil");
  const btnSubmitLicense = document.getElementById("btn-submit-license");
  const licenseBlocker = document.getElementById("license-blocker");
  const stepItseStatus = document.getElementById("step-itse-status");
  const licenseForm = document.getElementById("license-form");
  const licenseResult = document.getElementById("license-result");

  if (chkDefensa && btnSubmitLicense && licenseBlocker) {
    const syncLicenseLock = () => {
      const hasDefensa = chkDefensa.checked;
      btnSubmitLicense.disabled = !hasDefensa;
      btnSubmitLicense.setAttribute("aria-disabled", String(!hasDefensa));
      licenseBlocker.hidden = hasDefensa;

      if (stepItseStatus) {
        stepItseStatus.innerHTML = hasDefensa
          ? "<strong>2. Defensa Civil (ITSE):</strong> Verificado"
          : "<strong>2. Defensa Civil (ITSE):</strong> Pendiente";
        stepItseStatus.className = hasDefensa ? "step-done" : "step-current";
      }
    };

    chkDefensa.addEventListener("change", syncLicenseLock);
    syncLicenseLock();

    licenseForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!chkDefensa.checked) return;
      btnSubmitLicense.disabled = true;
      btnSubmitLicense.textContent = "Solicitud enviada";
      licenseResult.hidden = false;
      licenseResult.innerHTML = "<strong>Solicitud registrada (#LIC-2026-084).</strong> Todos los requisitos previos fueron validados.";
    });
  }

  const btnCorregirNegocio = document.getElementById("btn-corregir-negocio");
  const bizName = document.getElementById("biz-name");
  const bizRuc = document.getElementById("biz-ruc");

  if (btnCorregirNegocio && bizName && bizRuc) {
    btnCorregirNegocio.addEventListener("click", () => {
      const isLocked = bizName.readOnly;
      bizName.readOnly = !isLocked;
      bizRuc.readOnly = !isLocked;
      btnCorregirNegocio.textContent = isLocked ? "Guardar cambios" : "Corregir datos";
      if (isLocked) bizName.focus();
    });
  }

  // Asistente IA
  const aiChatForm = document.getElementById("ai-chat-form");
  const aiQuestion = document.getElementById("ai-question");
  const aiChatLog = document.getElementById("ai-chat-log");

  if (aiChatForm && aiQuestion && aiChatLog) {
    aiChatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = aiQuestion.value.trim();
      if (!text) return;

      const userP = document.createElement("p");
      userP.className = "chat-bubble";
      userP.innerHTML = `<strong>Tú:</strong> ${text}`;
      aiChatLog.appendChild(userP);

      const botP = document.createElement("p");
      botP.className = "chat-bubble";
      botP.innerHTML = `<strong>Asistente IA:</strong> Según el TUPA vigente (Ítem 14.2), los locales de riesgo bajo requieren extintor vigente, señalética y botiquín básico. Usa "Ver fuente oficial" para revisar la norma.`;
      aiChatLog.appendChild(botP);

      aiQuestion.value = "";
      aiChatLog.scrollTop = aiChatLog.scrollHeight;
    });
  }

  // Privacidad ON/OFF
  const privacyToggle = document.getElementById("privacy-toggle");
  const privacyStateText = document.getElementById("privacy-state-text");
  const privacyFeedback = document.getElementById("privacy-feedback");

  if (privacyToggle && privacyStateText && privacyFeedback) {
    privacyToggle.addEventListener("change", () => {
      const isOn = privacyToggle.checked;
      privacyToggle.setAttribute("aria-checked", String(isOn));
      privacyStateText.textContent = isOn ? "ACTIVADO (ON)" : "DESACTIVADO (OFF)";
      privacyFeedback.textContent = isOn
        ? "Historial activado: guardaremos tus borradores solo en este navegador."
        : "Modo privado activo: tus consultas se borran al cerrar esta página.";
    });
  }

  /* =========================================================
     5. PÁGINA 3 (ciudadanos.html): Reconocimiento de imagen,
        Cambiar categoría, Editar dirección, Ticket y Reserva
     ========================================================= */
  const photoUpload = document.getElementById("photo-upload");
  const btnSimPhoto = document.getElementById("btn-sim-photo");
  const photoStatus = document.getElementById("photo-preview-status");
  const catSelect = document.getElementById("incident-category");
  const addrInput = document.getElementById("incident-address");

  const runImageRecognition = (fileName) => {
    if (!photoStatus || !catSelect || !addrInput) return;
    photoStatus.textContent = `Analizando "${fileName}"...`;
    setTimeout(() => {
      catSelect.value = "Bache en vía pública";
      addrInput.value = "Av. Universitaria cdra. 18 (GPS detectado)";
      photoStatus.innerHTML = `<strong>IA detectó:</strong> Bache en vía pública (confianza alta). Puedes usar "Cambiar categoría" o "Editar dirección".`;
    }, 600);
  };

  if (photoUpload) {
    photoUpload.addEventListener("change", () => {
      const file = photoUpload.files[0];
      if (file) runImageRecognition(file.name);
    });
  }

  if (btnSimPhoto) {
    btnSimPhoto.addEventListener("click", () => {
      runImageRecognition("foto_calle_movil.jpg");
    });
  }

  const btnCambiarCat = document.getElementById("btn-cambiar-categoria");
  const btnEditarDir = document.getElementById("btn-editar-direccion");

  if (btnCambiarCat && catSelect) {
    btnCambiarCat.addEventListener("click", () => {
      catSelect.disabled = false;
      catSelect.focus();
    });
  }

  if (btnEditarDir && addrInput) {
    btnEditarDir.addEventListener("click", () => {
      addrInput.readOnly = false;
      addrInput.focus();
    });
  }

  // Envío de reporte y actualización de Confirmación de ticket
  const incidentForm = document.getElementById("incident-form");
  const ticketStatus = document.getElementById("ticket-status");
  const ticketId = document.getElementById("ticket-id");
  const ticketCat = document.getElementById("ticket-cat");
  const ticketAddr = document.getElementById("ticket-addr");

  if (incidentForm && ticketId) {
    incidentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const generatedId = "REP-" + Math.floor(10000 + Math.random() * 90000);
      ticketStatus.textContent = "Recibido y asignado a cuadrilla";
      ticketId.textContent = generatedId;
      ticketCat.textContent = catSelect.value;
      ticketAddr.textContent = addrInput.value.trim() || "Dirección no especificada";
      document.getElementById("ticket-panel").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // Reserva rápida
  const bookingForm = document.getElementById("quick-booking-form");
  const bookingResult = document.getElementById("booking-result");

  if (bookingForm && bookingResult) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const service = document.getElementById("booking-service").value;
      const slot = document.getElementById("booking-slot").value;
      bookingResult.hidden = false;
      bookingResult.innerHTML = `<strong>Cita confirmada:</strong> ${service} hoy a las <strong>${slot}</strong>. Código de acceso: <strong>CIT-309</strong>.`;
    });
  }
});