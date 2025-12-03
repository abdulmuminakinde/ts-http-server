import type { Request, Response } from "express";
import { respondwithJSON, respondWithError } from "./json.js";

export async function handlerValidateChirp(req: Request, res: Response) {
  type parameters = {
    body: string;
  };

  const params: parameters = req.body;

  if (params.body.length > 140) {
    respondWithError(res, 400, "Chirp is too long");
    return;
  }

  respondwithJSON(res, 200, { valid: true });
}
