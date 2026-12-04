import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import { getOrderById } from "../api/orderApi";
import OrderDetails from "./OrderDetails";

vi.mock("../api/orderApi", () => ({
  getOrderById: vi.fn(),
}));

describe("Order details errors", () => {
  it.each([
    [{ response: { data: { message: "Order not found" } } }, "Order not found"],
    [new Error("Network error"), "Unable to load order details."],
  ])("shows an appropriate error and a link back to orders", async (error, message) => {
    getOrderById.mockRejectedValueOnce(error);
    render(
      <MemoryRouter initialEntries={["/orders/123"]}>
        <Routes>
          <Route path="/orders/:orderId" element={<OrderDetails />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByText(message)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to My Orders/ })).toHaveAttribute(
      "href",
      "/orders",
    );
  });
});
