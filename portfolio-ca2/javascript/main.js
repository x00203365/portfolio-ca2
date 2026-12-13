document.addEventListener("DOMContentLoaded", () => {
  // 1. Project Cards
  const projectCatalog = [
    {
      id: "rental-car-location-system",
      title: "Rental Car Location System",
      year: 2,
      yearLabel: "2nd Year",
      summary:
        "Uses sensors at car park entrances and exits to track rental cars by registration plate, publishes telemetry via MQTT to a database logger and Supabase SQL, and notifies employees of car location on a Svelte, HTML5, CSS, and JavaScript front end across Google Cloud and Azure.",
      tags: [
        "MQTT",
        "Supabase SQL",
        "Svelte",
        "JavaScript",
        "CSS",
        "HTML5",
        "Google Cloud",
        "Azure"
      ],
      img: "images/year 2 project topology.png"
    },
    {
      id: "cloud-ransomware-backup-defense",
      title: "Protecting Critical Cloud Infrastructure & Backups",
      year: 4,
      yearLabel: "4th Year",
      summary:
        "Protects critical cloud infrastructure and backups against ransomware and admin identity compromises. Tested locally with MinIO, Trivy, and Docker alongside AWS S3 Object Locking, KMS keys, AWS IAM, AWS ECS Fargate/EKS, and AWS RDS.",
      tags: [
        "MinIO",
        "Trivy",
        "Docker",
        "AWS S3 Object Lock",
        "KMS",
        "AWS IAM",
        "AWS ECS/EKS",
        "AWS RDS"
      ],
      img: "images/use case 2.jpeg"
    }
  ];

  let chosenYear = null;
  let searchTerm = "";

  const projectsContainer = document.getElementById("projectsContainer");
  const projectSearchBox = document.getElementById("projectSearchBox");
  const projectFilterButtons = document.querySelectorAll(".project-filter-btn");

  const normalizeQuery = (value) => value.trim().toLowerCase();

  const projectMatches = (proj, yearFilter, query) => {
    const yearActive = yearFilter !== null;
    const queryActive = query.length > 0;

    const matchesYear =
      !yearActive || yearFilter === "all" || String(proj.year) === yearFilter;

    if (!queryActive) return matchesYear;

    const inTitle = proj.title.toLowerCase().includes(query);
    const inSummary = proj.summary.toLowerCase().includes(query);
    const inTags = proj.tags.some((tag) => tag.toLowerCase().includes(query));

    return matchesYear && (inTitle || inSummary || inTags);
  };

  const projectCardHtml = (proj) => {
    const badges = proj.tags
      .map((t) => `<span class="badge text-bg-secondary me-1 mb-1">${t}</span>`)
      .join("");

    return `
        <div class="col">
          <article class="card h-100 shadow-sm">
            <img src="${proj.img}" class="card-img-top project-card-img" alt="${proj.title}" />
            <div class="card-body d-flex flex-column">
              <div class="mb-2">
                <span class="badge text-bg-primary me-1">${proj.yearLabel}</span>
                ${badges}
              </div>
              <h3 class="h5 fw-bold card-title">${proj.title}</h3>
              <p class="card-text small text-body-secondary flex-grow-1">${proj.summary}</p>
            </div>
          </article>
        </div>`;
  };

  function renderProjects() {
    if (!projectsContainer) return;

    const query = normalizeQuery(searchTerm);
    const yearActive = chosenYear !== null;
    const queryActive = query.length > 0;

    if (!yearActive && !queryActive) {
      projectsContainer.innerHTML = "";
      return;
    }

    const visibleProjects = projectCatalog.filter((proj) =>
      projectMatches(proj, chosenYear, query)
    );

    if (visibleProjects.length === 0) {
      projectsContainer.innerHTML = `
        <div class="col-12">
          <div class="alert alert-secondary mb-0">No matching projects found for that filter or search query.</div>
        </div>`;
      return;
    }

    projectsContainer.innerHTML = visibleProjects.map(projectCardHtml).join("");
  }

  const setButtonToInactive = (btn) => {
    btn.classList.remove("active", "btn-primary");
    btn.classList.add("btn-outline-primary");
  };

  const setButtonToActive = (btn) => {
    btn.classList.add("active", "btn-primary");
    btn.classList.remove("btn-outline-primary");
  };

  projectFilterButtons.forEach((btn) => {
    setButtonToInactive(btn);

    btn.addEventListener("click", () => {
      const clickedYear = btn.dataset.year || "all";

      if (chosenYear === clickedYear) {
        chosenYear = null;
        setButtonToInactive(btn);
        renderProjects();
        return;
      }

      chosenYear = clickedYear;
      projectFilterButtons.forEach(setButtonToInactive);
      setButtonToActive(btn);
      renderProjects();
    });
  });

  if (projectSearchBox) {
    projectSearchBox.addEventListener("input", (event) => {
      searchTerm = event.target.value;
      renderProjects();
    });
  }

  renderProjects();

  // 2. Persistent Dark/Light Theme Toggle + Copy Email + Form Validation Feedback
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleIcon = document.getElementById("themeToggleIcon");
  const THEME_KEY = "ca2_portfolio_theme";

  function applyColorTheme(mode) {
    const darkActive = mode === "dark";
    document.body.classList.toggle("dark-mode", darkActive);
    document.documentElement.setAttribute(
      "data-bs-theme",
      darkActive ? "dark" : "light"
    );

    if (themeToggleIcon) {
      themeToggleIcon.className = darkActive
        ? "bi bi-sun-fill"
        : "bi bi-moon-stars";
    }
  }

  const readStoredTheme = () => {
    try {
      return localStorage.getItem(THEME_KEY) || "light";
    } catch {
      return "light";
    }
  };

  applyColorTheme(readStoredTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextMode = document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";

      try {
        localStorage.setItem(THEME_KEY, nextMode);
      } catch {
        // Ignore storage errors in restricted contexts
      }

      applyColorTheme(nextMode);
    });
  }

  const copyEmailAction = document.getElementById("copyEmailAction");
  const portfolioEmail = document.getElementById("portfolioEmail");
  const copyStatusMsg = document.getElementById("copyStatusMsg");

  if (copyEmailAction && portfolioEmail && copyStatusMsg) {
    copyEmailAction.addEventListener("click", async () => {
      const emailText = portfolioEmail.textContent.trim();

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(emailText);
          copyStatusMsg.textContent = "Email copied to clipboard.";
          return;
        }

        copyStatusMsg.textContent =
          "Clipboard API unavailable; please copy the address manually.";
      } catch {
        copyStatusMsg.textContent =
          "Could not copy automatically; please copy the address manually.";
      }
    });
  }

  const contactFormBox = document.getElementById("contactFormBox");
  const contactFormMsg = document.getElementById("contactFormMsg");

  if (contactFormBox && contactFormMsg) {
    contactFormBox.addEventListener("submit", (event) => {
      event.preventDefault();
      contactFormMsg.className = "small mt-2 text-success";
      contactFormMsg.textContent =
        "Thank you — your details and message have been sent.";
      contactFormBox.reset();
    });
  }
});