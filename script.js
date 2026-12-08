const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 MB

// Dynamic WhatsApp config (editable via /admin.html -> config.json)
const siteWhatsApp = {
  display: "+1 581 598 0128",
  digits: "15815980128",
};

function applyWhatsAppConfig(display, digits) {
  const cleanDigits = String(digits || "").replace(/\D/g, "");
  if (!cleanDigits) return;
  const cleanDisplay = String(display || `+${cleanDigits}`).trim();
  siteWhatsApp.display = cleanDisplay;
  siteWhatsApp.digits = cleanDigits;

  const waBase = `https://wa.me/${cleanDigits}`;

  const topbarLink = document.querySelector("a.topbar-link");
  if (topbarLink) {
    topbarLink.href = waBase;
    const strong = topbarLink.querySelector("strong");
    if (strong) strong.textContent = cleanDisplay;
  }

  const confirmStrong = document.querySelector("#confirmationBox p strong:last-of-type");
  if (confirmStrong) {
    confirmStrong.textContent = cleanDisplay;
  }

  const shareBtn = document.getElementById("whatsappShareBtn");
  if (shareBtn) {
    if (!shareBtn.href.includes("?text=")) {
      shareBtn.href = waBase;
    }
    const span = shareBtn.querySelector("span");
    if (span) span.textContent = `Open WhatsApp (${cleanDisplay})`;
  }

  const footerLink = document.querySelector("a.footer-contact-link");
  if (footerLink) {
    footerLink.href = waBase;
    footerLink.textContent = `WhatsApp: ${cleanDisplay}`;
  }

  const floatBtn = document.querySelector("a.wa-float");
  if (floatBtn) {
    floatBtn.href = waBase;
    floatBtn.setAttribute("aria-label", `Chat on WhatsApp ${cleanDisplay}`);
    floatBtn.setAttribute("title", `Chat on WhatsApp: ${cleanDisplay}`);
  }
}

fetch(`./config.json?v=${Date.now()}`, { cache: "no-store" })
  .then((res) => (res.ok ? res.json() : null))
  .then((cfg) => {
    if (cfg && (cfg.whatsappDigits || cfg.whatsappDisplay)) {
      applyWhatsAppConfig(cfg.whatsappDisplay, cfg.whatsappDigits || cfg.whatsappDisplay);
    }
  })
  .catch(() => {});
const ALLOWED_EXTENSIONS = [
  "pdf",
  "zip",
  "rar",
  "7z",
  "jpg",
  "jpeg",
  "png",
  "webp",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "txt",
];

const showcaseData = {
  canada: {
    image: "images/CA.jpg",
    badge: "Now Recruiting",
    label: "CANADA",
    title: "Work Visa Opportunities in Canada",
    sub: "Food Packing, Security Guard, Driver, Painter, Plumber, Operator & Agriculture.",
    countryValue: "Canada",
    jobValue: "",
  },
  packing: {
    image: "images/canada-packing.jpg",
    badge: "High Demand",
    label: "CANADA • FOOD PACKING",
    title: "Food Packing & Warehouse Staff",
    sub: "Modern packaging lines, sorting & logistics • CAD $3,000 / mo + Free Air Ticket.",
    countryValue: "Canada",
    jobValue: "Food Packing",
  },
  labour: {
    image: "images/canada-labour.jpg",
    badge: "Urgent Hiring",
    label: "CANADA • SKILLED LABOUR",
    title: "Skilled & General Labour in Canada",
    sub: "Drivers, Painters, Plumbers, Operators, Security Guards & Agriculture roles.",
    countryValue: "Canada",
    jobValue: "Operator",
  },
};

let activeShowcaseKey = "canada";

const tabButtons = document.querySelectorAll(".tab-btn");
const showcaseImg = document.getElementById("showcaseImg");
const showcaseBadge = document.getElementById("showcaseBadge");
const showcaseLabel = document.getElementById("showcaseLabel");
const showcaseTitle = document.getElementById("showcaseTitle");
const showcaseSub = document.getElementById("showcaseSub");
const showcaseUploadBtn = document.getElementById("showcaseUploadBtn");

const uploadForm = document.getElementById("uploadForm");
const countrySelect = document.getElementById("country");
const jobCategorySelect = document.getElementById("jobCategory");
const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const docCategory = document.getElementById("docCategory");
const fileListWrap = document.getElementById("fileListWrap");
const fileListEl = document.getElementById("fileList");
const fileCountEl = document.getElementById("fileCount");
const clearFilesBtn = document.getElementById("clearFilesBtn");
const formMessage = document.getElementById("formMessage");
const confirmationBox = document.getElementById("confirmationBox");
const refIdEl = document.getElementById("refId");
const confirmSummaryEl = document.getElementById("confirmSummary");
const whatsappShareBtn = document.getElementById("whatsappShareBtn");
const shareFilesBtn = document.getElementById("shareFilesBtn");
const newSubmissionBtn = document.getElementById("newSubmissionBtn");

let lastWaText = "";

document.getElementById("year").textContent = new Date().getFullYear();

// Mobile Drawer Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

if (mobileMenuBtn && mobileDrawer) {
  const menuIcon = mobileMenuBtn.querySelector(".icon-menu");
  const closeIcon = mobileMenuBtn.querySelector(".icon-close");

  const setDrawerState = (open) => {
    mobileDrawer.classList.toggle("hidden", !open);
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    if (menuIcon) menuIcon.classList.toggle("hidden", open);
    if (closeIcon) closeIcon.classList.toggle("hidden", !open);
  };

  mobileMenuBtn.addEventListener("click", () => {
    const willOpen = mobileDrawer.classList.contains("hidden");
    setDrawerState(willOpen);
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawerState(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawerState(false);
  });
}

// Hero Background Image Slideshow
const heroSlides = document.querySelectorAll(".hero-slide");
const heroSlideDots = document.querySelectorAll(".hero-slide-dot");

if (heroSlides.length > 1) {
  let currentSlide = 0;
  let slideTimer = null;

  const goToSlide = (nextIdx) => {
    if (nextIdx === currentSlide) return;
    const prevSlide = heroSlides[currentSlide];
    const nextSlide = heroSlides[nextIdx];

    prevSlide.classList.remove("active");
    prevSlide.classList.add("leaving");
    setTimeout(() => prevSlide.classList.remove("leaving"), 1100);

    nextSlide.classList.add("active");
    currentSlide = nextIdx;

    heroSlideDots.forEach((dot, idx) => {
      const isActive = idx === currentSlide;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-selected", String(isActive));
    });
  };

  const startSlider = () => {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      goToSlide((currentSlide + 1) % heroSlides.length);
    }, 4500);
  };

  heroSlideDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.slide);
      if (!Number.isNaN(idx)) {
        goToSlide(idx);
        startSlider();
      }
    });
  });

  startSlider();
}

// Hero Country Showcase (Canada)
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.tab;
    const data = showcaseData[key];
    if (!data) return;

    activeShowcaseKey = key;
    tabButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });

    showcaseImg.src = data.image;
    showcaseImg.alt = data.title;
    showcaseBadge.textContent = data.badge;
    showcaseLabel.textContent = data.label;
    showcaseTitle.textContent = data.title;
    showcaseSub.textContent = data.sub;
  });
});

const countryPanelData = {
  Canada: {
    tag: "CANADA WORK VISA",
    heading: "Canada Employment & Visa Processing",
    desc: "Employer-supported Canadian work visa processing for Food Packing, Security Guard, Driver, Painter, Plumber, Operator & Agriculture.",
    salary: "CAD $3,000 / mo",
    embassyFee: "$450",
    selectionFee: "$500",
  },
};

let activeCountry = "Canada";

const countryTabs = document.querySelectorAll("[data-country-tab]");
const formCountryTabs = document.querySelectorAll("[data-form-country]");
const salaryBadges = document.querySelectorAll(".salary-badge");
const panelCountryTag = document.getElementById("panelCountryTag");
const panelCountryHeading = document.getElementById("panelCountryHeading");
const panelCountryDesc = document.getElementById("panelCountryDesc");
const panelSalary = document.getElementById("panelSalary");
const panelEmbassyFee = document.getElementById("panelEmbassyFee");
const panelSelectionFee = document.getElementById("panelSelectionFee");
const formCountryBanner = document.getElementById("formCountryBanner");

function syncActiveCountry(countryName) {
  const info = countryPanelData[countryName];
  if (!info) return;
  activeCountry = countryName;

  countryTabs.forEach((btn) => {
    const isActive = btn.dataset.countryTab === countryName;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  formCountryTabs.forEach((btn) => {
    const isActive = btn.dataset.formCountry === countryName;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  salaryBadges.forEach((badge) => {
    badge.textContent = badge.dataset.customSalary || info.salary;
  });

  if (panelCountryTag) panelCountryTag.textContent = info.tag;
  if (panelCountryHeading) panelCountryHeading.textContent = info.heading;
  if (panelCountryDesc) panelCountryDesc.textContent = info.desc;
  if (panelSalary) panelSalary.textContent = info.salary;
  if (panelEmbassyFee) panelEmbassyFee.textContent = info.embassyFee;
  if (panelSelectionFee) panelSelectionFee.textContent = info.selectionFee;
  if (formCountryBanner) {
    formCountryBanner.innerHTML = `Applying for <strong>${countryName}</strong> &bull; Salary: <strong>${info.salary}</strong> &bull; Embassy Fee: <strong>${info.embassyFee}</strong> + Selection Fee: <strong>${info.selectionFee}</strong> = <strong>Total $950</strong>`;
  }
  countrySelect.value = countryName;
}

countryTabs.forEach((btn) => {
  btn.addEventListener("click", () => syncActiveCountry(btn.dataset.countryTab));
});

formCountryTabs.forEach((btn) => {
  btn.addEventListener("click", () => syncActiveCountry(btn.dataset.formCountry));
});

countrySelect.addEventListener("change", () => {
  if (countrySelect.value) syncActiveCountry(countrySelect.value);
});

showcaseUploadBtn.addEventListener("click", () => {
  const current = showcaseData[activeShowcaseKey] || showcaseData.canada;
  syncActiveCountry(current.countryValue);
  if (current.jobValue) {
    jobCategorySelect.value = current.jobValue;
  }
  document.getElementById("upload").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-select-job]").forEach((btn) => {
  btn.addEventListener("click", () => {
    syncActiveCountry(activeCountry);
    jobCategorySelect.value = btn.dataset.selectJob;
    document.getElementById("upload").scrollIntoView({ behavior: "smooth" });
  });
});

// Document Upload State
/** @type {Array<{ id: string, file: File, category: string, previewUrl: string }>} */
let attachedFiles = [];

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showError(msg) {
  formMessage.textContent = msg;
  formMessage.className = "form-message error";
}

function clearMessage() {
  formMessage.textContent = "";
  formMessage.className = "form-message hidden";
}

function addFiles(files) {
  clearMessage();
  const category = docCategory.value;
  const errors = [];

  Array.from(files).forEach((file) => {
    const ext = file.name.split(".").pop().toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      errors.push(`"${file.name}" is not a supported file type.`);
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      errors.push(`"${file.name}" exceeds the 25 MB limit.`);
      return;
    }
    const isDuplicate = attachedFiles.some(
      (item) => item.file.name === file.name && item.file.size === file.size
    );
    if (isDuplicate) {
      errors.push(`"${file.name}" is already attached.`);
      return;
    }

    attachedFiles.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      file,
      category,
      previewUrl: URL.createObjectURL(file),
    });
  });

  if (errors.length > 0) {
    showError(errors.join(" "));
  }
  renderFileList();
}

function removeFile(id) {
  const idx = attachedFiles.findIndex((item) => item.id === id);
  if (idx !== -1) {
    URL.revokeObjectURL(attachedFiles[idx].previewUrl);
    attachedFiles.splice(idx, 1);
    renderFileList();
  }
}

function clearAllFiles() {
  attachedFiles.forEach((item) => URL.revokeObjectURL(item.previewUrl));
  attachedFiles = [];
  fileInput.value = "";
  renderFileList();
}

function renderFileList() {
  fileCountEl.textContent = attachedFiles.length;

  if (attachedFiles.length === 0) {
    fileListWrap.classList.add("hidden");
    fileListEl.innerHTML = "";
    return;
  }

  fileListWrap.classList.remove("hidden");
  fileListEl.innerHTML = attachedFiles
    .map(
      (item) => `
      <li class="file-item">
        <div class="file-meta">
          <div class="file-name" title="${escapeHtml(item.file.name)}">${escapeHtml(item.file.name)}</div>
          <div class="file-sub">
            <span class="file-tag">${escapeHtml(item.category)}</span>
            <span>${formatBytes(item.file.size)}</span>
          </div>
        </div>
        <div class="file-actions">
          <a class="file-link" href="${item.previewUrl}" target="_blank" rel="noopener noreferrer">Preview</a>
          <button type="button" class="remove-btn" data-id="${item.id}" aria-label="Remove ${escapeHtml(item.file.name)}">&times;</button>
        </div>
      </li>
    `
    )
    .join("");
}

dropZone.addEventListener("click", () => fileInput.click());
dropZone.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fileInput.click();
  }
});

fileInput.addEventListener("change", (e) => {
  if (e.target.files.length > 0) {
    addFiles(e.target.files);
    fileInput.value = "";
  }
});

["dragenter", "dragover"].forEach((evt) => {
  dropZone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropZone.classList.add("drag-over");
  });
});

["dragleave", "drop"].forEach((evt) => {
  dropZone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropZone.classList.remove("drag-over");
  });
});

dropZone.addEventListener("drop", (e) => {
  if (e.dataTransfer.files.length > 0) {
    addFiles(e.dataTransfer.files);
  }
});

fileListEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".remove-btn");
  if (btn) removeFile(btn.dataset.id);
});

clearFilesBtn.addEventListener("click", clearAllFiles);

// Submit Handler (saves locally on localhost, sends directly to WhatsApp +1 581 598 0128)
uploadForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearMessage();

  const fullName = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const country = countrySelect.value;
  const jobCategory = jobCategorySelect.value;

  if (!fullName || !phone || !email || !country || !jobCategory) {
    showError("Please fill in all required fields.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError("Please enter a valid email address.");
    return;
  }

  if (attachedFiles.length === 0) {
    showError("Please attach at least one document before submitting.");
    return;
  }

  const submitBtn = uploadForm.querySelector('button[type="submit"]');
  const originalLabel = submitBtn.textContent;
  const isLocalHost =
    window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

  let refId = `EFC-${Math.floor(100000 + Math.random() * 900000)}`;
  let savedToServer = false;

  if (isLocalHost) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Uploading Documents...";
    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("phone", phone);
      formData.append("email", email);
      formData.append("country", country);
      formData.append("jobCategory", jobCategory);
      formData.append("categories", JSON.stringify(attachedFiles.map((f) => f.category)));
      attachedFiles.forEach((item) => {
        formData.append("documents", item.file);
      });

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        if (data.ok && data.refId) {
          refId = data.refId;
          savedToServer = Boolean(data.savedToServer);
        }
      } else if (response.status === 400) {
        const data = await response.json().catch(() => ({}));
        showError(data.error || "Upload failed. Please check your files and try again.");
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
        return;
      }
    } catch {
      // Fallback if local server is unavailable
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  }

  const info = countryPanelData[country] || countryPanelData.Canada;
  refIdEl.textContent = refId;

  const docsHtml = attachedFiles
    .map((f) => `${escapeHtml(f.category)}: ${escapeHtml(f.file.name)} (${formatBytes(f.file.size)})`)
    .join("<br />");

  const statusLine = savedToServer
    ? `<div><strong>Server Storage:</strong> Saved to <code>uploads/${escapeHtml(refId)}/</code></div>`
    : `<div><strong>WhatsApp Number:</strong> ${escapeHtml(siteWhatsApp.display)} (attach your selected files in the chat)</div>`;

  confirmSummaryEl.innerHTML = `
    <div><strong>Applicant:</strong> ${escapeHtml(fullName)}</div>
    <div><strong>Contact:</strong> ${escapeHtml(phone)} &bull; ${escapeHtml(email)}</div>
    <div><strong>Destination Country:</strong> ${escapeHtml(country)} (${escapeHtml(info.salary)})</div>
    <div><strong>Job Category:</strong> ${escapeHtml(jobCategory)}</div>
    <div><strong>Fees:</strong> Embassy Fee ${escapeHtml(info.embassyFee)} (with docs) + Selection Fee ${escapeHtml(info.selectionFee)} (after selection) = <strong>Total $950</strong></div>
    ${statusLine}
    <div><strong>Attached Documents (${attachedFiles.length}):</strong><br />${docsHtml}</div>
  `;

  const numberedDocs = attachedFiles
    .map((f, idx) => `${idx + 1}. ${f.category}: ${f.file.name}`)
    .join("\n");

  lastWaText = [
    `*Eden Food Company — Visa Application*`,
    `Ref ID: ${refId}`,
    `Name: ${fullName}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Country: ${country} (${info.salary})`,
    `Job Category: ${jobCategory}`,
    `Fees: Embassy Fee ${info.embassyFee} (with docs) + Selection Fee ${info.selectionFee} (after selection) = Total $950`,
    ``,
    `*Attached Documents (${attachedFiles.length}):*`,
    numberedDocs,
  ].join("\n");

  const waUrl = `https://wa.me/${siteWhatsApp.digits}?text=${encodeURIComponent(lastWaText)}`;

  if (whatsappShareBtn) {
    whatsappShareBtn.href = waUrl;
  }

  // Enable native mobile file sharing (sends actual PDF/JPG files to WhatsApp on phones)
  const rawFiles = attachedFiles.map((item) => item.file);
  if (shareFilesBtn && navigator.canShare && navigator.canShare({ files: rawFiles })) {
    shareFilesBtn.classList.remove("hidden");
  } else if (shareFilesBtn) {
    shareFilesBtn.classList.add("hidden");
  }

  uploadForm.classList.add("hidden");
  confirmationBox.classList.remove("hidden");

  // Open WhatsApp directly (synchronous on live site so popup blockers won't block it)
  window.open(waUrl, "_blank", "noopener,noreferrer");
});

if (shareFilesBtn) {
  shareFilesBtn.addEventListener("click", async () => {
    const rawFiles = attachedFiles.map((item) => item.file);
    if (navigator.share && navigator.canShare && navigator.canShare({ files: rawFiles })) {
      try {
        await navigator.share({
          title: "Eden Food Company — Visa Documents",
          text: lastWaText,
          files: rawFiles,
        });
      } catch {
        // User cancelled share sheet
      }
    }
  });
}

newSubmissionBtn.addEventListener("click", () => {
  uploadForm.reset();
  clearAllFiles();
  clearMessage();
  confirmationBox.classList.add("hidden");
  uploadForm.classList.remove("hidden");
});
