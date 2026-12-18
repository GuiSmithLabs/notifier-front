import { ApiError } from "@/clients/http-client";
import { toSaveUserError, toUserLoadFailure } from "./user-errors";

describe("toSaveUserError", () => {
  it("maps 409 to emailInUse", () => {
    expect(toSaveUserError(new ApiError(409, "x"))).toBe("emailInUse");
  });
  it("maps any other error to genericError", () => {
    expect(toSaveUserError(new ApiError(500, "x"))).toBe("genericError");
    expect(toSaveUserError(new Error("network"))).toBe("genericError");
  });
});

describe("toUserLoadFailure", () => {
  it("maps 404 to notFound", () => {
    expect(toUserLoadFailure(new ApiError(404, "x"))).toBe("notFound");
  });
  it("maps any other error to failed", () => {
    expect(toUserLoadFailure(new ApiError(500, "x"))).toBe("failed");
    expect(toUserLoadFailure(new Error("network"))).toBe("failed");
  });
});
