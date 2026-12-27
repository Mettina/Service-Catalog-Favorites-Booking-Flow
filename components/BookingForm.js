"use client";
import { useState } from "react";
import { Banknote, Smartphone, Landmark, CreditCard } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import {
  validateBooking,
  todayString,
  isPastSlot,
} from "@/lib/validateBooking";
import { createBookingReference } from "@/lib/bookingReference";
const STEPS = ["Details", "Date & time", "Payment", "Done"];
const STEP_FIELDS = [
  ["fullName", "phone", "email"],
  ["date", "time"],
  ["paymentMethod"],
];
const TIME_SLOTS = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];
const PAYMENT_METHODS = [
  { name: "Cash on arrival", hint: "Pay at the salon", Icon: Banknote },
  { name: "Telebirr", hint: "Mobile money", Icon: Smartphone },
  { name: "Bank transfer", hint: "Pay from your bank", Icon: Landmark },
  { name: "Card", hint: "Debit or credit card", Icon: CreditCard },
];
const emptyValues = {
  fullName: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  paymentMethod: "",
};

function Tracker({ current, finished }) {
  return (
    <ol className="stepper" aria-label="Booking progress">
      {STEPS.map((label, i) => {
        const status = finished || i < current ? "done" : i === current ? "current" : "todo";
        return (
          <li
            key={label}
            className={`step ${status}`}
            aria-current={status === "current" ? "step" : undefined}
          >
            <span className="step-dot">{status === "done" ? "✓" : i + 1}</span>
            <span>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default function BookingForm({ services, open, onClose }) {
  const { state, dispatch } = useShop();
  const [values, setValues] = useState(emptyValues);
  const [touched, setTouched] = useState({});
  const [step, setStep] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  if (!open) return null;

  const errors = validateBooking(values, state.cart.length);
  const showError = (field) => (touched[field] || showAll) && errors[field];

  const lines = state.cart
    .map((item) => {
      const service = services.find((s) => s.id === item.id);
      return service
        ? { name: service.name, quantity: item.quantity, price: service.price }
        : null;
    })
    .filter(Boolean);
  const total = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

  function handleChange(e) {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    if (name === "date" && next.time && isPastSlot(value, next.time)) {
      next.time = "";
    }
    setValues(next);
  }

  function handleBlur(e) {
    setTouched({ ...touched, [e.target.name]: true });
  }

  function pickTime(time) {
    setValues({ ...values, time });
    setTouched({ ...touched, time: true });
  }

  function handleNext() {
    const blocked =
      STEP_FIELDS[step].some((f) => errors[f]) || (step === 0 && errors.cart);
    if (blocked) {
      setShowAll(true);
      return;
    }
    setShowAll(false);
    setStep(step + 1);
  }

  function handleBack() {
    setShowAll(false);
    setStep(step - 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (step < 2) {
      handleNext();
      return;
    }
    const firstBad = STEP_FIELDS.findIndex((fields) =>
      fields.some((f) => errors[f])
    );
    if (firstBad !== -1 || errors.cart) {
      setShowAll(true);
      setStep(firstBad === -1 ? 0 : firstBad);
      return;
    }
    const reference = createBookingReference();
    setConfirmation({ reference, values, lines, total });
    dispatch({ type: "CLEAR_CART" });
  }

  function handleClose() {
    setValues(emptyValues);
    setTouched({});
    setStep(0);
    setShowAll(false);
    setConfirmation(null);
    onClose();
  }

  if (confirmation) {
    const c = confirmation;
    return (
      <div className="overlay modal-overlay" onClick={handleClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <Tracker current={3} finished />
          <div className="success-head">
            <span className="success-icon" aria-hidden="true">
              ✓
            </span>
            <h2>Booking request received</h2>
            <p className="reference">Reference: {c.reference}</p>
          </div>

          <dl className="summary">
            <div>
              <dt>Name</dt>
              <dd>{c.values.fullName}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{c.values.phone}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{c.values.email}</dd>
            </div>
            <div>
              <dt>Date and time</dt>
              <dd>
                {new Date(`${c.values.date}T${c.values.time}`).toLocaleString()}
              </dd>
            </div>
            <div>
              <dt>Payment</dt>
              <dd>{c.values.paymentMethod}</dd>
            </div>
          </dl>

          <ul className="summary-items">
            {c.lines.map((l) => (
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
            <strong>{c.total} ETB</strong>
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

        <Tracker current={step} />
        {lines.length > 0 && (
          <p className="booking-strip">
            {lines.map((l) => l.name).join(" + ")} · {total} ETB
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {errors.cart && <p className="field-error">{errors.cart}</p>}

          {step === 0 && (
            <>
              <h3 className="step-title">Your details</h3>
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
            </>
          )}

          {step === 1 && (
            <>
              <h3 className="step-title">Date and time</h3>
              <div className="field">
                <label htmlFor="date">Preferred date</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  min={todayString()}
                  value={values.date}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={showError("date") ? "invalid" : ""}
                />
                {showError("date") && (
                  <p className="field-error">{errors.date}</p>
                )}
              </div>

              <div className="field">
                <span className="field-label">Preferred time</span>
                <div className="slots">
                  {TIME_SLOTS.map((slot) => {
                    const past = values.date && isPastSlot(values.date, slot);
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={past}
                        aria-pressed={values.time === slot}
                        className={values.time === slot ? "slot selected" : "slot"}
                        onClick={() => pickTime(slot)}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                {showError("time") && (
                  <p className="field-error">{errors.time}</p>
                )}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3 className="step-title">Payment</h3>
              <fieldset className="pay-group">
                <legend>Payment method</legend>
                {PAYMENT_METHODS.map(({ name, hint, Icon }) => (
                  <label
                    key={name}
                    className={
                      values.paymentMethod === name
                        ? "pay-option selected"
                        : "pay-option"
                    }
                  >
                  <input
                      type="radio"
                      name="paymentMethod"
                      value={name}
                      checked={values.paymentMethod === name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    <span className="pay-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="pay-text">
                      <strong>{name}</strong>
                      <small>{hint}</small>
                    </span>
                  </label>
                ))}
              </fieldset>
              {showError("paymentMethod") && (
                <p className="field-error">{errors.paymentMethod}</p>
              )}
              <p className="summary-total">
                <span>Total</span>
                <strong>{total} ETB</strong>
              </p>
            </>
          )}

          <div className="form-nav">
            {step > 0 && (
              <button type="button" className="btn-ghost" onClick={handleBack}>
                Back
              </button>
            )}
            {step < 2 ? (
              <button type="button" className="btn-primary" onClick={handleNext}>
                CONTINUE
              </button>
            ) : (
              <button type="submit" className="btn-primary">
                CONFIRM BOOKING
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}