import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ErrorMessage, LoadingMessage } from "./StatusMessage";

describe("status messages", () => {
  it("renders a loading message with the existing status styling", () => {
    render(<LoadingMessage>Loading books...</LoadingMessage>);

    expect(screen.getByText("Loading books...")).toHaveClass("status-message");
    expect(screen.getByText("Loading books...").tagName).toBe("P");
  });

  it("renders no error element for an empty message", () => {
    const { container } = render(<ErrorMessage>{""}</ErrorMessage>);

    expect(container).toBeEmptyDOMElement();
  });

  it("renders an error with the requested element and accessibility attributes", () => {
    render(
      <ErrorMessage as="div" id="username-error" role="alert">
        Enter a username.
      </ErrorMessage>,
    );

    const message = screen.getByRole("alert");
    expect(message).toHaveTextContent("Enter a username.");
    expect(message).toHaveAttribute("id", "username-error");
    expect(message).toHaveClass("error-message");
    expect(message.tagName).toBe("DIV");
  });

  it("renders errors as paragraphs by default", () => {
    render(<ErrorMessage>Unable to load your cart.</ErrorMessage>);

    const message = screen.getByText("Unable to load your cart.");
    expect(message.tagName).toBe("P");
    expect(message).toHaveClass("error-message");
  });
});
