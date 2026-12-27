export function logger(req, res, next) {
  const start = Date.now();
  const shortId = (req.id || "").slice(0, 8);

  res.on("finish", () => {
    const duration = Date.now() - start;
    const ts = new Date().toISOString();
    console.log(`[${ts}] ${shortId} ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`);
  });

  next();
}
