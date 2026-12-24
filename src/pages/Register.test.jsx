import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";

import { registerUser } from "../api/authApi";
import Register from "./Register";

vi.mock("../api/authApi", () => ({
  registerUser: vi.fn(),
}));

function renderRegister() {
  return render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>,
  );
}

describe("Registration page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("submits the registration details and shows success", async () => {
    registerUser.mockResolvedValue({});

    renderRegister();

    fireEvent.change(screen.getByPlaceholderText("Enter username"), {
      target: { value: "reader" },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter email"), {
      target: { value: "reader@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter password"), {
      target: { value: "secure-password" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    expect(registerUser).toHaveBeenCalledWith({
      username: "reader",
      email: "reader@example.com",
      password: "secure-password",
    });
    expect(
      await screen.findByText("Registration successful! Please login."),
    ).toBeInTheDocument();
  });

  it("displays the API error when registration fails", async () => {
    registerUser.mockRejectedValue({
      response: { data: { message: "Email is already registered" } },
    });

    renderRegister();

    fireEvent.change(screen.getByPlaceholderText("Enter username"), {
      target: { value: "reader" },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter email"), {
      target: { value: "reader@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter password"), {
      target: { value: "secure-password" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    expect(
      await screen.findByText("Email is already registered"),
    ).toBeInTheDocument();
  });

  it("displays a field-specific API error when no general message is provided", async () => {
    registerUser.mockRejectedValue({
      response: { data: { username: "Username is taken" } },
    });

    renderRegister();
    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "reader" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "reader@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "secure-password" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    expect(await screen.findByText("Username is taken")).toBeInTheDocument();
  });

  it("requires a valid email and a password of at least eight characters", () => {
    renderRegister();

    const email = screen.getByPlaceholderText("Enter email");
    const password = screen.getByPlaceholderText("Enter password");

    expect(email).toBeRequired();
    expect(email).toHaveAttribute("type", "email");
    expect(password).toBeRequired();
    expect(password).toHaveAttribute("minlength", "8");
  });

  it("shows required field errors without submitting", () => {
    renderRegister();

    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    expect(screen.getByText("Enter a username.")).toBeInTheDocument();
    expect(screen.getByText("Enter an email address.")).toBeInTheDocument();
    expect(screen.getByText("Enter a password.")).toBeInTheDocument();
    expect(registerUser).not.toHaveBeenCalled();
  });

  it("rejects whitespace-only usernames, invalid emails and short passwords", () => {
    renderRegister();

    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "   " },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "invalid-email" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "1234567" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    expect(screen.getByText("Enter a username.")).toBeInTheDocument();
    expect(
      screen.getByText("Enter a valid email address."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Password must be at least 8 characters."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(registerUser).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "reader@example.com" },
    });
    expect(
      screen.queryByText("Enter a valid email address."),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Enter a username.")).toBeInTheDocument();
  });

  it("accepts a password of exactly eight characters", async () => {
    registerUser.mockResolvedValue({});
    renderRegister();

    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "reader" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "reader@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "12345678" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    expect(registerUser).toHaveBeenCalledWith({
      username: "reader",
      email: "reader@example.com",
      password: "12345678",
    });
    expect(
      await screen.findByText("Registration successful! Please login."),
    ).toBeInTheDocument();
  });
});
