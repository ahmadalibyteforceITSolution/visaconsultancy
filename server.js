import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const UPLOADS_ROOT = path.join(__dirname, "uploads");
const SUBMISSIONS_LOG = path.join(UPLOADS_ROOT, "submissions.json");

const ALLOWED_EXTENSIONS = new Set([
  ".pdf",
  ".zip",
  ".rar",
  ".7z",
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".txt",
]);
const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 MB

fs.mkdirSync(UPLOADS_ROOT, { recursive: true });

const app = express();
app.use(express.json());
app.use(express.static(__dirname, { index: "index.html" }));

const storage = multer.diskStorage({
  destination(req, _file, cb) {
    const folder = path.join(UPLOADS_ROOT, req.submissionRefId);
    fs.mkdirSync(folder, { recursive: true });
    cb(null, folder);
  },
  filename(_req, file, cb) {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, `${Date.now()}-${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE, files: 15 },
  fileFilter(_req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return cb(new Error(`Unsupported file type: ${file.originalname}`));
    }
    cb(null, true);
  },
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "Eden Food Company — Immigration & Visa Solutions" });
});

app.post(
  "/api/upload",
  (req, _res, next) => {
    req.submissionRefId = `EFC-${Math.floor(100000 + Math.random() * 900000)}`;
    next();
  },
  (req, res, next) => {
    upload.array("documents", 15)(req, res, (err) => {
      if (err) {
        return res.status(400).json({ ok: false, error: err.message });
      }
      next();
    });
  },
  (req, res) => {
    const { fullName = "", phone = "", email = "", country = "", jobCategory = "" } = req.body;
    let categories = [];
    try {
      categories = JSON.parse(req.body.categories || "[]");
    } catch {
      categories = [];
    }

    if (!fullName.trim() || !phone.trim() || !email.trim() || !country.trim() || !jobCategory.trim()) {
      return res.status(400).json({ ok: false, error: "Please fill in all required fields." });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ ok: false, error: "Please attach at least one document." });
    }

    const savedFiles = req.files.map((file, idx) => ({
      originalName: file.originalname,
      storedName: file.filename,
      category: categories[idx] || "Document",
      size: file.size,
      relativePath: path.join("uploads", req.submissionRefId, file.filename).replaceAll("\\", "/"),
    }));

    const record = {
      refId: req.submissionRefId,
      submittedAt: new Date().toISOString(),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      country: country.trim(),
      jobCategory: jobCategory.trim(),
      files: savedFiles,
    };

    let existing = [];
    if (fs.existsSync(SUBMISSIONS_LOG)) {
      try {
        existing = JSON.parse(fs.readFileSync(SUBMISSIONS_LOG, "utf-8"));
      } catch {
        existing = [];
      }
    }
    existing.unshift(record);
    fs.writeFileSync(SUBMISSIONS_LOG, JSON.stringify(existing, null, 2));

    res.json({
      ok: true,
      savedToServer: true,
      refId: record.refId,
      files: savedFiles,
    });
  }
);

app.get("/api/submissions", (_req, res) => {
  if (!fs.existsSync(SUBMISSIONS_LOG)) {
    return res.json({ ok: true, submissions: [] });
  }
  try {
    const data = JSON.parse(fs.readFileSync(SUBMISSIONS_LOG, "utf-8"));
    res.json({ ok: true, submissions: data });
  } catch {
    res.json({ ok: true, submissions: [] });
  }
});

app.listen(PORT, () => {
  console.log(`Transit Consultancy Portal running at http://localhost:${PORT}`);
});
