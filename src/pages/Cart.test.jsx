import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { clearCart, getCart, removeCartItem } from "../api/cartApi";
import Cart from "./Cart";

vi.mock("../api/cartApi", () => ({
  getCart: vi.fn(),
  updateCartItem: vi.fn(),
  removeCartItem: vi.fn(),
  clearCart: vi.fn(),
}));

const cart = {
  items: [
    {
      id: 1,
      title: "A book",
      author: "An author",
      quantity: 1,
      unitPrice: 10,
      lineTotal: 10,
      available: true,
    },
  ],
  totalQuantity: 1,
  subtotal: 10,
};

describe("Cart loading", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it.each([
    ["Remove", removeCartItem],
    ["Clear Cart", clearCart],
  ])("reloads the cart after %s", async (buttonName, mutation) => {
    getCart.mockResolvedValueOnce(cart).mockResolvedValueOnce({ items: [] });
    mutation.mockResolvedValue();

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>,
    );
    expect(await screen.findByText("A book")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: buttonName }));

    expect(await screen.findByText("Your cart is empty")).toBeInTheDocument();
    expect(getCart).toHaveBeenCalledTimes(2);
    if (buttonName === "Remove") expect(mutation).toHaveBeenCalledWith(1);
    else expect(mutation).toHaveBeenCalledOnce();
  });
});
