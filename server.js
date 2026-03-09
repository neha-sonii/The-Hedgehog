const express = require("express");
const path = require("path");

const app = express();
const port = Number(process.env.PORT) || 3000;
const publicDir = path.join(__dirname, "public");

app.disable("x-powered-by");

// Normalize the old static entry path so the bundled router lands on "/".
app.get("/index.html", (_req, res) => {
  res.redirect(302, "/");
});

app.use(express.static(publicDir));

app.use((req, res, next) => {
  if (req.method !== "GET") {
    return next();
  }

  if (path.extname(req.path)) {
    return res.status(404).send("Not found");
  }

  return res.redirect(302, "/");
});

app.use((_req, res) => {
  res.status(404).send("Not found");
});

app.listen(port, () => {
  console.log(`The Hedgehog Cafe server listening on http://localhost:${port}`);
});
