"use client";
import { useState } from "react";
import { useShop } from "@/context/ShopContext";
import { validateBooking } from "@/lib/validateBooking";

const emptyValues = {
  fullName: "",
  phone: "",
  email: "",
  dateTime: "",
  paymentMethod: "",
};

export default function BookingForm({ services, open, onClose }) {
  const { state, dispatch } = useShop();
  const [values, setValues] = useState(emptyValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  if (!open) return null;

  const errors = validateBooking(values, state.cart.length);
  const showError = (field) => (touched[field] || submitted) && errors[field];

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function handleBlur(e) {
    setTouched({ ...touched, [e.target.name]: true });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;

    const lines = state.cart
      .map((item) => {
        const service = services.find((s) => s.id === item.id);
        return service
          ? { name: service.name, quantity: item.quantity, price: service.price }
          : null;
      })
      .filter(Boolean);
    const total = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
    const reference = "BK-" + Date.now().toString().slice(-6);

    setConfirmation({ reference, values, lines, total });
    dispatch({ type: "CLEAR_CART" });
  }

  function handleClose() {
    setValues(emptyValues);
    setTouched({});
    setSubmitted(false);
    setConfirmation(null);
    onClose();
  }

   if (confirmation) {
    return (
      <div className="overlay modal-overlay" onClick={handleClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div className="success-head">
            <span className="success-icon" aria-hidden="true">
              ✓
            </span>
            <h2>Booking request received</h2>
            <p className="reference">Reference: {confirmation.reference}</p>
          </div>

          <dl className="summary">
            <div>
              <dt>Name</dt>
              <dd>{confirmation.values.fullName}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{confirmation.values.phone}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{confirmation.values.email}</dd>
            </div>
            <div>
              <dt>Date and time</dt>
              <dd>
                {new Date(confirmation.values.dateTime).toLocaleString()}
              </dd>
            </div>
            <div>
              <dt>Payment</dt>
              <dd>{confirmation.values.paymentMethod}</dd>
            </div>
          </dl>

          <ul className="summary-items">
            {confirmation.lines.map((l) => (
              <li key={l.name}>
                <span>
                  {l.name} × {l.quantity}
                </span>
                <strong>{l.price * l.quantity} ETB</strong>
              </li>
            ))}
          </ul>

          <p className="summary-total">
            <span>Total</span>
            <strong>{confirmation.total} ETB</strong>
          </p>

          <button className="btn-primary" onClick={handleClose}>
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="overlay modal-overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>Confirm Your Booking</h2>
          <button onClick={handleClose}>Close</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {errors.cart && <p className="field-error">{errors.cart}</p>}

          <div className="field">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={showError("fullName") ? "invalid" : ""}
            />
            {showError("fullName") && (
              <p className="field-error">{errors.fullName}</p>
            )}
          </div>

          <div className="field">
            <label htmlFor="phone">Phone number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="09xxxxxxxx"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={showError("phone") ? "invalid" : ""}
            />
            {showError("phone") && (
              <p className="field-error">{errors.phone}</p>
            )}
          </div>

          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={showError("email") ? "invalid" : ""}
            />
            {showError("email") && (
              <p className="field-error">{errors.email}</p>
            )}
          </div>

          <div className="field">
            <label htmlFor="dateTime">Preferred date and time</label>
            <input
              id="dateTime"
              name="dateTime"
              type="datetime-local"
              value={values.dateTime}
              onChange={handleChange}
              onBlur={handleBlur}
              className={showError("dateTime") ? "invalid" : ""}
            />
            {showError("dateTime") && (
              <p className="field-error">{errors.dateTime}</p>
            )}
          </div>

          <div className="field">
            <label htmlFor="paymentMethod">Payment method</label>
            <select
              id="paymentMethod"
              name="paymentMethod"
              value={values.paymentMethod}
              onChange={handleChange}
              onBlur={handleBlur}
              className={showError("paymentMethod") ? "invalid" : ""}
            >
              <option value="">Select a method</option>
              <option value="Cash on arrival">Cash on arrival</option>
              <option value="Telebirr">Telebirr</option>
              <option value="Bank transfer">Bank transfer</option>
              <option value="Card">Card</option>
            </select>
            {showError("paymentMethod") && (
              <p className="field-error">{errors.paymentMethod}</p>
            )}
          </div>

          <button type="submit" className="btn-primary">
            CONFIRM BOOKING
          </button>
        </form>
      </div>
    </div>
  );
}