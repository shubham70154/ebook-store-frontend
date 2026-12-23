import { describe, expect, it } from "vitest";
import { getApiErrorMessage } from "./apiErrors";

describe("getApiErrorMessage", () => {
  const fallback = "Please try again.";

  it("uses the API message before field-specific errors", () => {
    expect(
      getApiErrorMessage(
        {
          response: { data: { message: "Invalid request", username: "Taken" } },
        },
        fallback,
        ["username"],
      ),
    ).toBe("Invalid request");
  });

  it("uses the first available configured field message", () => {
    expect(
      getApiErrorMessage(
        { response: { data: { username: "", email: "Email is taken" } } },
        fallback,
        ["username", "email"],
      ),
    ).toBe("Email is taken");
  });

  it.each([
    undefined,
    new Error("Network error"),
    { response: { data: { message: "" } } },
    { response: { data: { message: "  " } } },
    { response: { data: { message: { detail: "Not renderable" } } } },
  ])("returns the fallback for a missing or unusable message", (error) => {
    expect(getApiErrorMessage(error, fallback)).toBe(fallback);
  });
});
