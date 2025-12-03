import type { Response } from "express";

export function respondwithJSON(res: Response, code: number, payload: any) {
  res.header("Content-Type", "application/json");
  const body = JSON.stringify(payload);
  res.status(code).send(body);
}

export function respondWithError(res: Response, code: number, message: string) {
  respondwithJSON(res, code, { error: message });
}
