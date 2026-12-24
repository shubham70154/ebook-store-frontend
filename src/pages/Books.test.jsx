import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { getAllBooks, searchBooks } from "../api/bookApi";
import Books from "./Books";

vi.mock("../api/bookApi", () => ({
  getAllBooks: vi.fn(),
  searchBooks: vi.fn(),
}));
vi.mock("../components/BookCard", () => ({
  default: ({ book }) => <p>{book.title}</p>,
}));

describe("Books loading", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("loads books initially and reloads them for an empty search", async () => {
    getAllBooks
      .mockResolvedValueOnce([{ id: 1, title: "First book" }])
      .mockResolvedValueOnce([{ id: 2, title: "Updated book" }]);

    render(
      <MemoryRouter>
        <Books />
      </MemoryRouter>,
    );
    expect(await screen.findByText("First book")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Search" }));

    expect(await screen.findByText("Updated book")).toBeInTheDocument();
    expect(getAllBooks).toHaveBeenCalledTimes(2);
    expect(searchBooks).not.toHaveBeenCalled();
  });

  it("shows a loading error when the initial request fails", async () => {
    getAllBooks.mockRejectedValue(new Error("Network error"));
    render(
      <MemoryRouter>
        <Books />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(
        screen.getByText("Unable to load books. Please try again."),
      ).toBeInTheDocument();
    });
  });
});
