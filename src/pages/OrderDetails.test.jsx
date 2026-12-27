import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Link, MemoryRouter, Route, Routes } from "react-router-dom";

import { getOrderById } from "../api/orderApi";
import OrderDetails from "./OrderDetails";

vi.mock("../api/orderApi", () => ({
  getOrderById: vi.fn(),
}));

describe("Order details errors", () => {
  it.each([
    [{ response: { data: { message: "Order not found" } } }, "Order not found"],
    [new Error("Network error"), "Unable to load order details."],
  ])(
    "shows an appropriate error and a link back to orders",
    async (error, message) => {
      getOrderById.mockRejectedValueOnce(error);
      render(
        <MemoryRouter initialEntries={["/orders/123"]}>
          <Routes>
            <Route path="/orders/:orderId" element={<OrderDetails />} />
          </Routes>
        </MemoryRouter>,
      );

      expect(await screen.findByText(message)).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: /Back to My Orders/ }),
      ).toHaveAttribute("href", "/orders");
    },
  );

  it("loads the new order when the route order ID changes", async () => {
    getOrderById.mockReset();
    getOrderById.mockImplementation(async (id) => ({
      id,
      status: "PAID",
      totalAmount: 10,
      items: [],
    }));

    render(
      <MemoryRouter initialEntries={["/orders/123"]}>
        <Link to="/orders/456">Other order</Link>
        <Routes>
          <Route path="/orders/:orderId" element={<OrderDetails />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByText("Order #123")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Other order" }));
    expect(await screen.findByText("Order #456")).toBeInTheDocument();
    expect(getOrderById).toHaveBeenCalledWith("123");
    expect(getOrderById).toHaveBeenCalledWith("456");
  });
});
