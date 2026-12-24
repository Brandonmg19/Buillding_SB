export default async function handler(req, res) {
  const REPO = "Brandonmg19/Buillding_SB";
  const { path = "", action = "contents" } = req.query;

  const headers = {
    "Accept": "application/vnd.github.v3+json",
    "User-Agent": "Buillding-SB-Portal"
  };

  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  let url;
  if (action === "releases") {
    url = `https://api.github.com/repos/${REPO}/releases?per_page=100`;
  } else if (action === "commits") {
    url = `https://api.github.com/repos/${REPO}/commits?per_page=1`;
  } else {
    const cleanPath = path
      ? "/" + path.split("/").map(encodeURIComponent).join("/")
      : "";
    url = `https://api.github.com/repos/${REPO}/contents${cleanPath}`;
  }

  try {
    const response = await fetch(url, { headers });
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.message || "Error al consultar GitHub" });
    }

    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: "Error de conexión con GitHub desde el servidor" });
  }
}
