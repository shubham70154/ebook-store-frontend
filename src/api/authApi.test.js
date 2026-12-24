import { beforeEach, describe, expect, it, vi } from "vitest";
import axiosInstance from "./axiosInstance";
import { authenticateUser } from "./authApi";

vi.mock("./axiosInstance", () => ({
  default: { post: vi.fn() },
}));

describe("authenticateUser", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("posts to the login endpoint and returns the authenticated user", async () => {
    const user = { username: "reader", roles: ["CUSTOMER"] };
    axiosInstance.post.mockResolvedValue({ data: user });

    await expect(authenticateUser()).resolves.toEqual(user);
    expect(axiosInstance.post).toHaveBeenCalledOnce();
    expect(axiosInstance.post).toHaveBeenCalledWith("/api/v1/auth/login");
  });

  it("propagates authentication failures", async () => {
    const error = new Error("Unauthorized");
    axiosInstance.post.mockRejectedValue(error);

    await expect(authenticateUser()).rejects.toBe(error);
  });
});
