import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "./Navbar";

vi.mock("../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

const logout = vi.fn();

function renderNavbar() {
  render(
    <MemoryRouter initialEntries={["/account"]}>
      <Navbar />
      <Routes>
        <Route path="/account" element={<p>Account page</p>} />
        <Route path="/" element={<p>Books page</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("Navbar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows login and registration links to guests", () => {
    useAuth.mockReturnValue({ user: null, logout, isAuthenticated: false });
    renderNavbar();

    expect(screen.getByRole("link", { name: "Books" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "Login" })).toHaveAttribute(
      "href",
      "/login",
    );
    expect(screen.getByRole("link", { name: "Register" })).toHaveAttribute(
      "href",
      "/register",
    );
    expect(
      screen.queryByRole("button", { name: "Logout" }),
    ).not.toBeInTheDocument();
  });

  it("shows customer links and logs out to the books page", () => {
    useAuth.mockReturnValue({
      user: { username: "reader", roles: ["CUSTOMER"] },
      logout,
      isAuthenticated: true,
    });
    renderNavbar();

    expect(screen.getByText("reader")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cart" })).toHaveAttribute(
      "href",
      "/cart",
    );
    expect(screen.getByRole("link", { name: "My Orders" })).toHaveAttribute(
      "href",
      "/orders",
    );
    expect(
      screen.queryByRole("link", { name: "Manage Books" }),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Logout" }));
    expect(logout).toHaveBeenCalledOnce();
    expect(screen.getByText("Books page")).toBeInTheDocument();
  });

  it("shows the management link to admins", () => {
    useAuth.mockReturnValue({
      user: { username: "admin", roles: ["ADMIN"] },
      logout,
      isAuthenticated: true,
    });
    renderNavbar();

    expect(screen.getByRole("link", { name: "Manage Books" })).toHaveAttribute(
      "href",
      "/admin/books",
    );
    expect(
      screen.queryByRole("link", { name: "Cart" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "My Orders" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Login" }),
    ).not.toBeInTheDocument();
  });
});
