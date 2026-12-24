import { ApiError } from "@/clients/http-client";
import { toSmtpActionError } from "./smtp-errors";

describe("toSmtpActionError", () => {
  it("maps 422 to a verification error carrying the server's reason", () => {
    expect(toSmtpActionError(new ApiError(422, "Invalid login"))).toEqual({
      kind: "verification",
      detail: "Invalid login",
    });
  });

  it("maps other API errors and network errors to a generic error", () => {
    expect(toSmtpActionError(new ApiError(500, "boom"))).toEqual({ kind: "genericError" });
    expect(toSmtpActionError(new TypeError("Failed to fetch"))).toEqual({ kind: "genericError" });
  });
});
