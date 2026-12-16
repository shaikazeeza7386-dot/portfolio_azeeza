// ==========================================
// Database & Email Delivery Configuration
// ==========================================
const DB_CONFIG = {
  recipientEmail: "shaikazeeza7386@gmail.com",
  // Live Google Apps Script Web App URL — sends real incoming Gmail notifications on mobile & laptop
  googleScriptUrl: "https://script.google.com/macros/s/AKfycbzLHcZATwy6flIJXSvg6IvLAmOVpo8jKS9gzWjkFLBgZDVT3409ERIrJE6G61BqsSop/exec",
  // Optional: Add your Supabase project URL & public anon key to store visitor messages in a cloud PostgreSQL table.
  // Run supabase-schema.sql in your Supabase SQL Editor first.
  supabaseUrl: "",
  supabaseAnonKey: "",
  supabaseTable: "contact_messages"
};

// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function closeMobileNav() {
  if (!menuBtn || !navLinks) return;
  navLinks.classList.remove("open");
  menuBtn.textContent = "☰";
  menuBtn.setAttribute("aria-expanded", "false");
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.textContent = isOpen ? "×" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("click", event => {
    if (!navLinks.classList.contains("open")) return;
    if (!navLinks.contains(event.target) && !menuBtn.contains(event.target)) {
      closeMobileNav();
    }
  });
}

// Active nav link scroll spy
const spySections = document.querySelectorAll("section[id]");
const spyLinks = document.querySelectorAll(".nav-links a[href^='#']");

function updateActiveNavLink() {
  const scrollPos = window.scrollY + 140;
  let currentId = "";
  spySections.forEach(sec => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      currentId = sec.getAttribute("id");
    }
  });
  spyLinks.forEach(link => {
    const href = link.getAttribute("href");
    link.classList.toggle("active", Boolean(currentId && href === `#${currentId}`));
  });
}

window.addEventListener("scroll", updateActiveNavLink, { passive: true });
updateActiveNavLink();

// Typing effect
const roles = ["Frontend Developer", "Creative Learner", "Future Software Engineer"];
const typing = document.getElementById("typing");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  if (!typing) return;
  const current = roles[roleIndex];
  typing.textContent = current.substring(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 90);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 45);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 800);
  }
}
typeEffect();

// Reveal elements and skill bars
const revealTargets = document.querySelectorAll(".reveal,.skill-card");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show", "visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: "0px 0px -20px 0px" });

  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("show", "visible"));
}

// Back to top button
const topBtn = document.getElementById("topBtn");
if (topBtn) {
  window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Cursor glow
const cursorGlow = document.getElementById("cursorGlow");
if (cursorGlow) {
  window.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
  }, { passive: true });
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Reusable draggable helper for floating orbs & badges
function makeDraggable(el) {
  if (!el) return;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let offsetX = 0;
  let offsetY = 0;

  el.addEventListener("pointerdown", event => {
    dragging = true;
    el.classList.add("dragging");
    el.setPointerCapture(event.pointerId);
    startX = event.clientX - offsetX;
    startY = event.clientY - offsetY;
  });

  el.addEventListener("pointermove", event => {
    if (!dragging) return;
    offsetX = event.clientX - startX;
    offsetY = event.clientY - startY;
    el.style.translate = `${offsetX}px ${offsetY}px`;
  });

  const endDrag = event => {
    dragging = false;
    el.classList.remove("dragging");
    if (event && event.pointerId !== undefined && el.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
  };
  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);

  el.addEventListener("dblclick", () => {
    offsetX = 0;
    offsetY = 0;
    el.style.translate = "";
  });
}

// Hero 3D Interactive Glass Prism (spin with inertia + mouse tilt) + Floating Rings & Orbs
const prismCore = document.getElementById("prismCore");
const heroScene = document.getElementById("heroScene");
const orbits = heroScene ? heroScene.querySelectorAll(".orbit") : [];

if (prismCore) {
  let rotX = 12;
  let rotY = -18;
  let velX = 0;
  let velY = 0.28;
  let dragging = false;
  let lastPt = { x: 0, y: 0 };

  const applyPrismTransform = () => {
    prismCore.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  };

  prismCore.addEventListener("pointerdown", event => {
    dragging = true;
    prismCore.classList.add("dragging");
    prismCore.setPointerCapture(event.pointerId);
    lastPt = { x: event.clientX, y: event.clientY };
    velX = 0;
    velY = 0;
  });

  prismCore.addEventListener("pointermove", event => {
    if (!dragging) return;
    const dx = event.clientX - lastPt.x;
    const dy = event.clientY - lastPt.y;
    rotY += dx * 0.55;
    rotX -= dy * 0.55;
    velY = dx * 0.18;
    velX = -dy * 0.18;
    lastPt = { x: event.clientX, y: event.clientY };
    if (prefersReducedMotion) applyPrismTransform();
  });

  const stopPrismDrag = event => {
    dragging = false;
    prismCore.classList.remove("dragging");
    if (event && event.pointerId !== undefined && prismCore.hasPointerCapture(event.pointerId)) {
      prismCore.releasePointerCapture(event.pointerId);
    }
  };
  prismCore.addEventListener("pointerup", stopPrismDrag);
  prismCore.addEventListener("pointercancel", stopPrismDrag);

  prismCore.addEventListener("dblclick", () => {
    rotX = 12;
    rotY = -18;
    velX = 0;
    velY = 0.28;
    applyPrismTransform();
  });

  if (prefersReducedMotion) {
    applyPrismTransform();
  } else {
    function animatePrism() {
      if (!dragging) {
        rotX += velX;
        rotY += velY;
        velX *= 0.94;
        velY = velY * 0.96 + 0.28 * 0.04;
      }
      applyPrismTransform();
      requestAnimationFrame(animatePrism);
    }
    animatePrism();
  }
}

document.querySelectorAll(".floating-label, .skill-orb").forEach(el => makeDraggable(el));

if (heroScene && orbits.length && !prefersReducedMotion) {
  heroScene.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    const rect = heroScene.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    orbits[0].style.transform = `rotateX(${68 - ny * 18}deg) rotateY(${14 + nx * 20}deg)`;
    if (orbits[1]) {
      orbits[1].style.transform = `rotateY(${62 + nx * 22}deg) rotateX(${24 - ny * 18}deg)`;
    }
    if (orbits[2]) {
      orbits[2].style.transform = `rotateX(${32 + ny * 15}deg) rotateY(${-46 + nx * 16}deg)`;
    }
  }, { passive: true });
}

// Subtle 3D tilt on interactive cards
if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".profile-card, .skill-card, .project-card, .cert-card").forEach(card => {
    card.classList.add("tilt-card");
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transition = "transform 0.08s ease-out, border-color .35s, box-shadow .35s";
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-6px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transition = "";
      card.style.transform = "";
    });
  });
}

// Interactive drifting background particles
const bgCanvas = document.getElementById("bgParticles");
if (bgCanvas && !prefersReducedMotion) {
  const ctx = bgCanvas.getContext("2d");
  if (ctx) {
    const pointer = { x: -9999, y: -9999 };
    let particles = [];

    function resizeParticles() {
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
      const count = Math.min(48, Math.max(20, Math.floor(window.innerWidth / 30)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * bgCanvas.width,
        y: Math.random() * bgCanvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.1,
        color: i % 3 === 0 ? "167, 139, 250" : "83, 244, 229"
      }));
    }

    window.addEventListener("resize", resizeParticles);
    window.addEventListener("pointermove", event => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    }, { passive: true });
    window.addEventListener("pointerleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    function drawParticles() {
      ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 130) {
          const push = (130 - dist) / 130;
          p.x += (dx / dist) * push * 1.8;
          p.y += (dy / dist) * push * 1.8;
        }

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > bgCanvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > bgCanvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.42)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const linkDist = Math.hypot(p.x - q.x, p.y - q.y);
          if (linkDist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(83, 244, 229, ${(1 - linkDist / 120) * 0.12})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawParticles);
    }

    resizeParticles();
    drawParticles();
  }
}

// Certificate Lightbox Modal
const certModal = document.getElementById("certModal");
const certModalImg = document.getElementById("certModalImg");
const certModalTitle = document.getElementById("certModalTitle");
const certModalIssuer = document.getElementById("certModalIssuer");
const certModalLink = document.getElementById("certModalLink");
const certModalClose = document.getElementById("certModalClose");
let lastCertTrigger = null;

function openCertModal(src, title, issuer, triggerEl) {
  if (!certModal || !certModalImg || !src) return;
  lastCertTrigger = triggerEl || document.activeElement;
  certModalImg.src = src;
  certModalImg.alt = title;
  if (certModalTitle) certModalTitle.textContent = title;
  if (certModalIssuer) certModalIssuer.textContent = issuer;
  if (certModalLink) certModalLink.href = src;
  certModal.classList.add("open");
  document.body.style.overflow = "hidden";
  if (certModalClose) certModalClose.focus();
}

function closeCertModal() {
  if (!certModal || !certModal.classList.contains("open")) return;
  certModal.classList.remove("open");
  if (certModalImg) certModalImg.removeAttribute("src");
  document.body.style.overflow = "";
  if (lastCertTrigger && typeof lastCertTrigger.focus === "function") {
    lastCertTrigger.focus();
  }
  lastCertTrigger = null;
}

document.querySelectorAll("[data-cert-src]").forEach(trigger => {
  const activate = () => {
    const src = trigger.getAttribute("data-cert-src");
    const title = trigger.getAttribute("data-cert-title") || "Certificate";
    const issuer = trigger.getAttribute("data-cert-issuer") || "Verified Credential";
    openCertModal(src, title, issuer, trigger);
  };

  trigger.addEventListener("click", activate);
  if (trigger.tagName !== "BUTTON") {
    trigger.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });
  }
});

if (certModalClose) certModalClose.addEventListener("click", closeCertModal);
if (certModal) {
  certModal.addEventListener("click", event => {
    if (event.target === certModal) closeCertModal();
  });
}

// ==========================================
// Direct Gmail Delivery & Optional Cloud DB
// ==========================================
async function saveMessageToSupabase(record) {
  if (!DB_CONFIG.supabaseUrl || !DB_CONFIG.supabaseAnonKey) {
    return false;
  }
  const baseUrl = DB_CONFIG.supabaseUrl.replace(/\/$/, "");
  const response = await fetch(`${baseUrl}/rest/v1/${DB_CONFIG.supabaseTable}`, {
    method: "POST",
    headers: {
      apikey: DB_CONFIG.supabaseAnonKey,
      Authorization: `Bearer ${DB_CONFIG.supabaseAnonKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    },
    body: JSON.stringify({
      name: record.name,
      email: record.email,
      subject: record.subject,
      message: record.message,
      created_at: record.timestamp
    })
  });
  if (!response.ok) {
    throw new Error("Supabase insert failed");
  }
  return true;
}

async function sendViaAppsScript(record) {
  if (!DB_CONFIG.googleScriptUrl) {
    return false;
  }
  // Use no-cors so Google Apps Script 302 redirect never throws CORS "Failed to fetch" on file:// or cross-origin sites
  await fetch(DB_CONFIG.googleScriptUrl.trim(), {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      name: record.name,
      email: record.email,
      subject: record.subject,
      message: record.message
    })
  });
  return true;
}

async function sendMessageToEmail(record) {
  // On file:// or localhost / 127.0.0.1 (Live Server), third-party form gateways block or reject local origins -> use Google Apps Script directly
  const isLocalOrigin =
    window.location.protocol === "file:" ||
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  if (isLocalOrigin) {
    if (await sendViaAppsScript(record)) {
      return { sent: true, provider: "Apps Script" };
    }
    return { sent: false, reason: "file-protocol" };
  }

  // Hosted / HTTP primary: FormSubmit sends from an external address (noreply@formsubmit.co),
  // which lands in Primary Inbox as Unread and reliably triggers mobile & laptop Gmail push notifications.
  try {
    const formData = new FormData();
    formData.append("name", record.name);
    formData.append("email", record.email);
    formData.append("subject", record.subject);
    formData.append("message", record.message);
    formData.append("_replyto", record.email);
    formData.append("_subject", `Portfolio Message: ${record.subject} (from ${record.name})`);
    formData.append("_captcha", "false");
    formData.append("_template", "table");

    const response = await fetch(`https://formsubmit.co/ajax/${DB_CONFIG.recipientEmail}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData
    });

    const payload = await response.json().catch(() => ({}));
    const isSuccess = response.ok && (payload.success === true || payload.success === "true");
    if (isSuccess) {
      return { sent: true, provider: "FormSubmit" };
    }

    const needsActivation = typeof payload.message === "string" && /activat/i.test(payload.message);
    if (needsActivation) {
      // Also deliver via Apps Script so the visitor's message isn't lost before FormSubmit is activated
      await sendViaAppsScript(record).catch(() => false);
      return { sent: false, needsActivation: true, message: payload.message };
    }
  } catch (_) {
    // Fall through to Google Apps Script fallback
  }

  if (await sendViaAppsScript(record)) {
    return { sent: true, provider: "Apps Script" };
  }

  throw new Error("Email delivery failed");
}

window.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCertModal();
    closeMobileNav();
  }
});

// Copy email cleanly on click without opening a Gmail Draft compose window
const copyEmailRow = document.getElementById("copyEmailRow");
const emailCopyText = document.getElementById("emailCopyText");
if (copyEmailRow) {
  const copyAndFocus = () => {
    const emailAddr = DB_CONFIG.recipientEmail;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailAddr).catch(() => {});
    }
    if (emailCopyText) {
      emailCopyText.textContent = "Copied: " + emailAddr;
      setTimeout(() => {
        emailCopyText.textContent = emailAddr;
      }, 2200);
    }
    const nameInput = document.getElementById("senderName");
    if (nameInput) nameInput.focus();
  };
  copyEmailRow.addEventListener("click", copyAndFocus);
  copyEmailRow.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      copyAndFocus();
    }
  });
}

// Contact Form Submission Pipeline (Direct to Gmail — nothing shown inside website)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subjectInput = document.getElementById("senderSubject");
    const subject = subjectInput ? subjectInput.value.trim() || "Portfolio Inquiry" : "Portfolio Inquiry";
    const message = document.getElementById("senderMessage").value.trim();
    const statusEl = document.getElementById("formStatus");
    const submitButton = contactForm.querySelector("button[type='submit']");

    if (!name || !email || !message) {
      if (statusEl) {
        statusEl.style.color = "#fb7185";
        statusEl.textContent = "Please fill in your name, email, and message.";
      }
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      if (statusEl) {
        statusEl.style.color = "#fb7185";
        statusEl.textContent = "Please enter a valid email address.";
      }
      return;
    }

    const originalLabel = submitButton ? submitButton.textContent : "SEND MESSAGE ↗";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "SENDING MESSAGE...";
    }

    const record = {
      timestamp: new Date().toISOString(),
      name,
      email,
      subject,
      message
    };

    let savedToCloudDb = false;
    let sentToEmail = false;
    let needsActivation = false;
    let failureReason = "";
    let errorDetail = "";

    try {
      savedToCloudDb = await saveMessageToSupabase(record);
    } catch (err) {
      console.warn("Supabase save skipped/failed:", err);
      savedToCloudDb = false;
    }

    try {
      const emailResult = await sendMessageToEmail(record);
      sentToEmail = emailResult.sent;
      needsActivation = Boolean(emailResult.needsActivation);
      failureReason = emailResult.reason || "";
    } catch (err) {
      console.warn("Email delivery failed:", err);
      sentToEmail = false;
      errorDetail = err && err.message ? err.message : "";
    }

    if (sentToEmail || savedToCloudDb) {
      if (statusEl) {
        statusEl.style.color = "var(--cyan)";
        statusEl.textContent = sentToEmail
          ? "Message sent! Azeeza will receive it in her Gmail shortly."
          : "Message submitted successfully!";
      }
      contactForm.reset();
    } else if (needsActivation) {
      if (statusEl) {
        statusEl.style.color = "#fbbf24";
        statusEl.textContent = `One-time activation email sent to ${DB_CONFIG.recipientEmail}. Please click 'Activate Form' in Gmail once to enable direct delivery!`;
      }
    } else {
      if (statusEl) {
        statusEl.style.color = "#fbbf24";
        statusEl.textContent = failureReason === "file-protocol"
          ? "To send messages directly to Gmail, please open this portfolio via GitHub Pages / http://localhost or add your Google Apps Script URL in script.js."
          : errorDetail
            ? `Could not send message (${errorDetail}). Please check your connection and try again.`
            : "Could not send message right now. Please check your internet connection and try again.";
      }
    }

    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = originalLabel;
    }
  });
}
