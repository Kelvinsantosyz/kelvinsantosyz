(() => {
  "use strict";

  const translations = {
    en: {
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.credentials": "Credentials",
      "nav.recommendations": "Feedback",
      "nav.stack": "Stack",
      "nav.contact": "Contact",
      "hero.kicker": "SÃO PAULO, BRAZIL · INFRASTRUCTURE, CLOUD & OBSERVABILITY",
      "hero.role": "IT Infrastructure, Cloud Operations & AIOps Analyst",
      "hero.bio":
        "3+ years operating hybrid Linux and Windows enterprise environments, critical networks, monitoring, IAM, and workflow automation across national and international operations — bridging high-availability IT operations with Multi-Cloud engineering (AWS, Azure, Magalu Cloud, and GCP).",
      "hero.ctaProjects": "Explore projects",
      "hero.ctaEmail": "Copy email",
      "spec.expLabel": "Experience",
      "spec.expVal": "3+ years in production",
      "spec.cloudLabel": "Multi-Cloud",
      "spec.credLabel": "Credentials",
      "spec.credVal": "16 verified certs & badges",
      "spec.opsLabel": "Global Ops",
      "spec.langLabel": "Languages",
      "spec.langVal": "PT Native · EN Interm. · ES Basic",
      "kpi.slaLabel": "SLA Compliance",
      "kpi.slaSub": "30–40 daily tickets · ServiceNow & Movidesk",
      "kpi.autoLabel": "Onboarding Time Cut",
      "kpi.autoSub": "~50 min → 10–15 min via REST APIs",
      "kpi.zeroLabel": "Migrations & Stabilization",
      "kpi.zeroSub": "100+ Win 11 PCs · 2 FortiGates · 35+ APs",
      "kpi.usersLabel": "Users & 15+ SaaS",
      "kpi.usersSub": "National & international MSP operations",
      "projects.title": "Projects, Labs & Technical Talks",
      "projects.desc":
        "Public repositories, AIOps labs, and initiatives focused on modern observability, application security auditing, LGPD compliance, and cloud architecture.",
      "filter.all": "All (7)",
      "filter.obs": "Observability & AI",
      "filter.cloud": "Cloud & Security",
      "filter.open": "Open Source & Talks",
      "proj.obsDesc":
        "Portable AI agent skill that audits entire codebases and implements modern observability with OpenTelemetry, Wide Events, SLI/SLO, Grafana MCP, and OWASP security checks.",
      "proj.secArchDesc":
        "Zero-dependency Markdown/Python 3 agent skills for evidence-based OWASP AST10 security auditing and ADR governance — validated on a real multi-DB Go/React application.",
      "proj.archiDesc":
        "AI-First distributed observability lab built with Prometheus, OpenTelemetry, and Grafana for anomaly diagnostics, alert correlation, and accelerated Root Cause Analysis (RCA).",
      "proj.sysDesc":
        "IT asset and ticketing platform featuring JWT HTTP-Only auth, Anti-XSS, and rate limiting — containerized with Docker on Amazon ECS Fargate over Linux, RDS, VPC, CloudWatch, and GitHub Actions.",
      "proj.gasDesc":
        "Automated Google Workspace auditing using Apps Script, Admin SDK Reports API, and Alert Center API with HMAC-SHA256 pseudonymization and automated alerts for LGPD compliance.",
      "proj.talkDesc":
        "Internal company-wide technical talk covering emerging security risks in LLMs and autonomous agents: Prompt Injection vectors, over-privileged agents, and practical defense governance.",
      "proj.liDesc":
        "Structured framework for technical LinkedIn profile auditing, recruiter SEO, XYZ impact metric conversion, and single-page ATS LaTeX resume generation.",
      "proj.livePage": "Open page ↗",
      "proj.showcase": "Live showcase ↗",
      "proj.repo": "Repository ↗",
      "proj.relatedArticle": "Related article ↗",
      "proj.seeFeedback": "Read manager feedback ↓",
      "exp.title": "Professional Experience",
      "exp.desc":
        "Hands-on track record across critical IT infrastructure, corporate networking, identity governance, monitoring, and automation.",
      "exp.pensoDate": "Jan 2025 – Present",
      "exp.pensoRole": "Junior IT Support Analyst — Infrastructure & Monitoring",
      "exp.penso1":
        "Support corporate environments (100+ employees directly and prior operations with ~400 users and 15+ SaaS platforms), resolving 30–40 daily tickets in ServiceNow and Movidesk at 95–98% SLA.",
      "exp.penso2":
        "Led zero-downtime network stabilization across 2 FortiGate firewalls, IPsec VPN, 4 Ubiquiti switches, and ~35 access points; deployed a UniFi controller on Ubuntu Server to optimize resources and cut costs.",
      "exp.penso3":
        "Automated onboarding/offboarding and finance reimbursement approvals via Google Admin SDK, Apps Script, Slack, and REST APIs, cutting execution time from ~50 minutes to 10–15 minutes (70–80% gain).",
      "exp.penso4":
        "Tuned Zabbix monitoring (eliminating false positives), administered Active Directory, Entra ID, M365, and Google Workspace (OUs, GPOs, SSO, MFA, SPF/DKIM/DMARC), authored runbooks, and delivered the Penso Day AI Security talk.",
      "exp.casperDate": "Aug 2024 – Jan 2025",
      "exp.casperRole": "IT Support & Endpoints Intern",
      "exp.casper1":
        "Migrated 100+ corporate workstations to Windows 11 (23H2 & 24H2) using Microsoft SCCM with zero operational interruption, including prior hardware and app compatibility mapping.",
      "exp.casper2":
        "Supported mission-critical IT infrastructure powering live broadcasts, handled incidents via Jira Service Desk, validated physical IT inventory in GLPI, and reviewed Active Directory GPOs.",
      "exp.ligaDate": "Sep 2023 – Jun 2024",
      "exp.ligaRole": "IT Support & Infrastructure Intern",
      "exp.liga1":
        "Monitored WAN links, switches, and ~15 access points per site using Zabbix and Grafana; administered Ubiquiti UniFi, pfSense, VLANs, DHCP, and DNS.",
      "exp.liga2":
        "Executed physical IT infrastructure relocation preserving operational continuity and consolidated SLA and performance dashboards in Power BI.",
      "cred.title": "Certifications, Publications & Education",
      "cred.desc":
        "16 official certifications, licenses, and badges with direct verification links across Microsoft Learn, Credly, Magalu Cloud, LINUXtips, New Relic, and FinOps Foundation.",
      "certFilter.core": "Cloud & Security (6)",
      "certFilter.aws": "AWS Badges (5)",
      "certFilter.obs": "Observability & IaC (5)",
      "certFilter.all": "All (16)",
      "cred.verify": "Verify ↗",
      "pub.desc":
        "Technical article exploring AI-assisted observability, distributed telemetry correlation, and operational reliability in modern cloud environments.",
      "pub.cta": "Read article ↗",
      "pub.profile": "AWS Profile ↗",
      "edu.kicker": "ACADEMIC BACKGROUND",
      "edu.cs": "B.Sc. in Computer Science",
      "edu.ads": "Associate Degree in Systems Analysis and Development",
      "edu.adsMeta": "UNINOVE · Completed Jul 2024",
      "courses.kicker": "SELECTED SPECIALIZED COURSES",
      "rec.title": "Recommendations",
      "rec.desc":
        "Direct feedback from managers, operational peers, and supported business teams — available in full on LinkedIn.",
      "rec.all": "View all (8) on LinkedIn ↗",
      "rec.gustavo":
        "I work with Kelvin as his direct manager at Penso. He solves daily issues with remarkable agility and creativity — handling network configurations, AD/Entra ID, Google Workspace, FortiGate firewalls, virtualization, and monitoring. He also brings strong AI foundations, featured in his talk at our company-wide event.",
      "rec.gustavoRole": "Direct Manager · Penso Tecnologia",
      "rec.gabriel":
        "Kelvin showed remarkable proactivity supporting us with a Google Apps Script automation beyond his original scope. Together we transformed our partner reimbursement workflow: every request automatically emails a summary to leaders for one-click approval, updating our tracking sheet in real time and cutting operational errors.",
      "rec.gabrielRole": "Finance · Medway",
      "rec.bianca":
        "His standout trait is proactivity paired with innovation. He observes daily operations, spots bottlenecks, and delivers practical solutions: Google Apps Script automations, asset tracking dashboards, Google Workspace & SSO integrations, and information security initiatives.",
      "rec.biancaRole": "Operations · Medway",
      "rec.isabela":
        "Kelvin consistently stands out for his speed and efficiency solving day-to-day issues. Beyond always being ready to help, he takes the time to clearly explain the technical context and root cause — combining strong technical depth with accessible communication.",
      "rec.isabelaRole": "Team Partner · LinkedIn",
      "stack.title": "Domains & Technologies",
      "stack.obs": "Observability & AIOps",
      "stack.sys": "Systems & Endpoints",
      "stack.net": "Networking, Identity & Security",
      "stack.auto": "Automation & ITSM",
      "contact.title": "Let's talk about Cloud, Infrastructure, or Operations?",
      "contact.desc":
        "Open to opportunities in Cloud Operations, IT Infrastructure / Support Engineering, and Junior DevOps, as well as technical conversations on observability, AIOps, and automation.",
      "contact.copyEmail": "Copy email",
      "toast.copied": "Email copied to clipboard"
    }
  };

  // Safe storage helpers (prevents SecurityError in sandboxed iframes or strict privacy modes)
  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage restrictions gracefully
    }
  }

  // Preserve original Portuguese strings from DOM
  const ptStrings = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    ptStrings[el.dataset.i18n] = el.textContent.trim();
  });
  ptStrings["toast.copied"] = "E-mail copiado: felipedossantoskelvin@gmail.com";
  translations.en["toast.copied"] = "Email copied: felipedossantoskelvin@gmail.com";

  let currentLang = safeGet("ks_lang") || "pt";
  const langToggle = document.getElementById("lang-toggle");

  function applyLanguage(lang) {
    currentLang = lang;
    safeSet("ks_lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    if (langToggle) {
      langToggle.textContent = lang === "en" ? "PT" : "EN";
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const text = lang === "en" ? translations.en[key] : ptStrings[key];
      if (text) el.textContent = text;
    });
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "pt" ? "en" : "pt");
    });
  }

  if (currentLang === "en") {
    applyLanguage("en");
  }

  // Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  const storedTheme = safeGet("ks_theme");
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    safeSet("ks_theme", theme);
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "Light" : "Dark";
    }
  }

  applyTheme(storedTheme || (prefersDark ? "dark" : "light"));

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // Mobile Menu
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function animateVisible(el) {
    el.classList.remove("filter-enter");
    void el.offsetWidth;
    el.classList.add("filter-enter");
  }

  // Project Filter
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", btn.classList.contains("is-active") ? "true" : "false");
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const show = target === "all" || categories.includes(target);
        card.classList.toggle("is-hidden", !show);
        if (show) animateVisible(card);
      });
    });
  });

  // Certification Filter
  const certFilterButtons = document.querySelectorAll("[data-cert-filter]");
  const certRows = document.querySelectorAll(".cert-row");

  certFilterButtons.forEach((btn) => {
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", btn.classList.contains("is-active") ? "true" : "false");
    btn.addEventListener("click", () => {
      const target = btn.dataset.certFilter;
      certFilterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      certRows.forEach((row) => {
        const cat = row.dataset.certCat;
        const show = target === "all" || cat === target;
        row.classList.toggle("is-hidden", !show);
        if (show) animateVisible(row);
      });
    });
  });

  // Copy Email with Clipboard API + execCommand fallback + Toast
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3000);
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll("[data-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      let copied = false;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = fallbackCopy(email);
        }
      } else {
        copied = fallbackCopy(email);
      }

      if (copied) {
        showToast(
          currentLang === "en" ? translations.en["toast.copied"] : ptStrings["toast.copied"]
        );
      } else {
        showToast(`E-mail: ${email}`);
      }
    });
  });
})();
