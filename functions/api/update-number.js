const AUTH_HASH = "25aebb40175d155dab074444f147ab9a9b47f9f2ae4040d3b1740e2b126d284f";
const OWNER = "ahmadalibyteforceITSolution";
const ALLOWED_REPOS = new Set(["visaconsultancy", "visa", "italyvisa"]);

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function toBase64Utf8(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method !== "POST") {
    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  }

  let bodyData = {};
  try {
    bodyData = await request.json();
  } catch {
    bodyData = {};
  }

  const { authHash, repo, siteName, whatsappDisplay, whatsappDigits } = bodyData || {};

  if (authHash !== AUTH_HASH) {
    return jsonResponse({ ok: false, error: "Unauthorized. Please sign in again." }, 401);
  }

  if (!ALLOWED_REPOS.has(repo)) {
    return jsonResponse({ ok: false, error: "Invalid repository." }, 400);
  }

  const cleanDigits = String(whatsappDigits || whatsappDisplay || "").replace(/\D/g, "");
  if (cleanDigits.length < 7) {
    return jsonResponse({ ok: false, error: "Please enter a valid WhatsApp number." }, 400);
  }

  const token = String(env.GITHUB_TOKEN || "").trim();
  if (!token) {
    return jsonResponse(
      {
        ok: false,
        error: "GITHUB_TOKEN is not set in Cloudflare Pages -> Settings -> Environment variables.",
      },
      500
    );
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
    let sha;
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
    const contentBase64 = toBase64Utf8(JSON.stringify(payload, null, 2) + "\n");

    const putBody = {
      message: `Update WhatsApp number to ${cleanDisplay}`,
      content: contentBase64,
      branch: "main",
    };
    if (sha) putBody.sha = sha;

    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify(putBody),
    });

    const result = await putRes.json().catch(() => ({}));
    if (!putRes.ok) {
      return jsonResponse(
        {
          ok: false,
          error: result.message || `GitHub API error (${putRes.status})`,
        },
        putRes.status
      );
    }

    return jsonResponse({ ok: true, whatsappDisplay: cleanDisplay, whatsappDigits: cleanDigits }, 200);
  } catch (err) {
    return jsonResponse({ ok: false, error: err?.message || "Unexpected server error" }, 500);
  }
}
