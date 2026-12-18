import { ApiError } from "@/clients/http-client";

export type SaveUserError = "emailInUse" | "genericError";
export type UserLoadFailure = "notFound" | "failed";

// 409 = e-mail já usado por outro usuário
export const toSaveUserError = (err: unknown): SaveUserError =>
  err instanceof ApiError && err.status === 409 ? "emailInUse" : "genericError";

export const toUserLoadFailure = (err: unknown): UserLoadFailure =>
  err instanceof ApiError && err.status === 404 ? "notFound" : "failed";
