import type { Request, Response } from "express";
import { respondwithJSON, respondWithError } from "./json.js";

export async function handlerValidateChirp(req: Request, res: Response) {
  type parameters = {
    body: string;
  };

  let body = "";

  req.on("data", (chunk) => {
    body += chunk;
  });

  let params: parameters;
  req.on("end", () => {
    try {
      params = JSON.parse(body);
      if (params.body.length > 140) {
        respondWithError(res, 400, "Chirp is too long");
      } else {
        respondwithJSON(res, 200, { valid: true });
      }
    } catch (error) {
      respondWithError(res, 400, "Something went wrong");
    }
  });
}
