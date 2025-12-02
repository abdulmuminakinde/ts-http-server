import type { Request, Response } from "express";
import { config } from "../config.js";

export async function handlerMetrics(_: Request, res: Response) {
  res.set("Content-Type", "text/html; charset=utf-8");
  const htmlResponse = `
<html>
  <body>
    <h1>Welcome, Chirpy Admin</h1>
    <p>Chirpy has been visited ${config.fileServerHits} times!</p>
  </body>
</html>

`;
  res.send(htmlResponse);
}

export async function handlerResetHits(_: Request, res: Response) {
  config.fileServerHits = 0;
  res.write("Hits reset to 0");
  res.end();
}
