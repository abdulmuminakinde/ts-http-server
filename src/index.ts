import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import {
  middlewareLogResponses,
  middlewareMetricsInc,
} from "./api/middleware.js";
import { handlerReadiness } from "./api/readiness.js";
import { handlerMetrics } from "./api/metrics.js";
import { handlerResetHits } from "./api/reset.js";
import { handlerValidateChirp } from "./api/validate.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(dirname(__filename));

const app = express();
const PORT = 8080;

app.use(middlewareLogResponses);
app.use(
  "/app",
  middlewareMetricsInc,
  express.static(path.join(__dirname, "src/app")),
);
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server is runnig at http://localhost:${PORT}`);
});

app.get("/api/healthz", handlerReadiness);
app.get("/admin/metrics", handlerMetrics);
app.post("/admin/reset", handlerResetHits);
app.post("/api/validate_chirp", handlerValidateChirp);
