import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getCart } from "../api/cartApi";
import { createOrder } from "../api/orderApi";
import { getApiErrorMessage } from "../utils/apiErrors";
import { ErrorMessage, LoadingMessage } from "../components/StatusMessage";

function Checkout() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Keep the idempotency key if the customer retries a failed request.
  const idempotencyKey = useRef(null);

  useEffect(() => {
    const loadCart = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getCart();
        setCart(data);
      } catch (error) {
        setError(getApiErrorMessage(error, "Unable to load your cart."));
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, []);

  const handlePlaceOrder = async () => {
    try {
      setPlacingOrder(true);
      setError("");

      if (!idempotencyKey.current) {
        idempotencyKey.current = crypto.randomUUID();
      }

      const order = await createOrder(idempotencyKey.current);

      // Redirect to payment after successful order creation.
      navigate(`/payment/${order.id}`);
    } catch (error) {
      setError(
        getApiErrorMessage(
          error,
          "Unable to create your order. Please try again.",
        ),
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return <LoadingMessage>Loading checkout...</LoadingMessage>;
  }

  if (error && !cart) {
    return <ErrorMessage>{error}</ErrorMessage>;
  }

  const items = cart?.items || [];
  const hasUnavailableItems = items.some((item) => !item.available);

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <ErrorMessage>{error}</ErrorMessage>

      {items.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some books before proceeding to checkout.</p>

          <Link to="/books" className="continue-shopping-button">
            Explore Books
          </Link>
        </div>
      ) : (
        <div className="checkout-layout">
          <div className="checkout-items">
            <h2>Order Items</h2>

            {items.map((item) => (
              <div className="checkout-item" key={item.id}>
                <div>
                  <h3>{item.title}</h3>
                  <p>By {item.author}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>Unit Price: ₹{Number(item.unitPrice).toFixed(2)}</p>
                </div>

                <strong>₹{Number(item.itemTotal).toFixed(2)}</strong>

                {!item.available && (
                  <p className="error-text">
                    This book is currently unavailable.
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{cart.totalQuantity}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>₹{Number(cart.subtotal).toFixed(2)}</strong>
            </div>

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>₹{Number(cart.subtotal).toFixed(2)}</strong>
            </div>

            <button
              className="place-order-button"
              onClick={handlePlaceOrder}
              disabled={placingOrder || hasUnavailableItems}
            >
              {placingOrder ? "Creating Order..." : "Place Order"}
            </button>

            {hasUnavailableItems && (
              <p className="error-text">
                Remove unavailable books before placing your order.
              </p>
            )}

            <Link to="/cart" className="back-to-cart-link">
              Back to Cart
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Checkout;
