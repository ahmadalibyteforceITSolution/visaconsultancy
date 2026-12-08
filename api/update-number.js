const AUTH_HASH = "25aebb40175d155dab074444f147ab9a9b47f9f2ae4040d3b1740e2b126d284f";
const OWNER = "ahmadalibyteforceITSolution";
const ALLOWED_REPOS = new Set(["visaconsultancy", "visa", "italyvisa"]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { authHash, repo, siteName, whatsappDisplay, whatsappDigits } = req.body || {};

  if (authHash !== AUTH_HASH) {
    return res.status(401).json({ ok: false, error: "Unauthorized. Please sign in again." });
  }

  if (!ALLOWED_REPOS.has(repo)) {
    return res.status(400).json({ ok: false, error: "Invalid repository." });
  }

  const cleanDigits = String(whatsappDigits || whatsappDisplay || "").replace(/\D/g, "");
  if (cleanDigits.length < 7) {
    return res.status(400).json({ ok: false, error: "Please enter a valid WhatsApp number." });
  }

  const token = (process.env.GITHUB_TOKEN || "").trim();
  if (!token) {
    return res.status(500).json({
      ok: false,
      error: "GITHUB_TOKEN is not set in Vercel Project Settings -> Environment Variables.",
    });
  }

  const cleanDisplay = String(whatsappDisplay || `+${cleanDigits}`).trim();
  const apiUrl = `https://api.github.com/repos/${OWNER}/${repo}/contents/config.json`;
  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    "User-Agent": "eden-food-whatsapp-updater",
  };

  try {
    let sha = undefined;
    const getRes = await fetch(`${apiUrl}?ref=main`, { headers });
    if (getRes.ok) {
      const current = await getRes.json();
      sha = current.sha;
    }

    const payload = {
      siteName: siteName || `Eden Food Company (${repo})`,
      whatsappDisplay: cleanDisplay,
      whatsappDigits: cleanDigits,
    };
    const contentBase64 = Buffer.from(JSON.stringify(payload, null, 2) + "\n", "utf-8").toString("base64");

    const body = {
      message: `Update WhatsApp number to ${cleanDisplay}`,
      content: contentBase64,
      branch: "main",
    };
    if (sha) body.sha = sha;

    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify(body),
    });

    const result = await putRes.json().catch(() => ({}));
    if (!putRes.ok) {
      return res.status(putRes.status).json({
        ok: false,
        error: result.message || `GitHub API error (${putRes.status})`,
      });
    }

    return res.status(200).json({ ok: true, whatsappDisplay: cleanDisplay, whatsappDigits: cleanDigits });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message || "Unexpected server error" });
  }
}
