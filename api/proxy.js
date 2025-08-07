export default async function handler(req, res) {
  const { url } = req.query;

  if (!url) {
    return res.status(400).send("Missing 'url' query parameter.");
  }

  try {
    const response = await fetch(url);
    const contentType = response.headers.get("content-type") || "text/plain";
    const data = await response.text();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", contentType);

    // ⛔ Bắt buộc thêm dòng này để không bị cache
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");

    res.status(200).send(data);
  } catch (error) {
    res.status(500).send("Error fetching URL.");
  }
}
