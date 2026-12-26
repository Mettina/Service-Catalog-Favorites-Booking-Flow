export function todayString() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export function isPastSlot(date, time) {
  return new Date(`${date}T${time}`) <= new Date();
}

export function validateBooking(values, cartCount) {
  const errors = {};

  const name = values.fullName.trim();
  if (!name) {
    errors.fullName = "Enter your full name.";
  } else if (name.length < 3) {
    errors.fullName = "Name must be at least 3 characters.";
  }

  const phone = values.phone.replace(/[\s-]/g, "");
  if (!phone) {
    errors.phone = "Enter your phone number.";
  } else if (!/^(\+251|0)[79]\d{8}$/.test(phone)) {
    errors.phone = "Use a valid number, like 0912345678 or +251912345678.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email, like name@example.com.";
  }

  if (!values.date) {
    errors.date = "Choose a date.";
  } else if (values.date < todayString()) {
    errors.date = "Choose today or a future date.";
  }

  if (!values.time) {
    errors.time = "Choose a time.";
  } else if (values.date && !errors.date && isPastSlot(values.date, values.time)) {
    errors.time = "Choose a time in the future.";
  }

  if (!values.paymentMethod) {
    errors.paymentMethod = "Select a payment method.";
  }

  if (cartCount === 0) {
    errors.cart = "Add at least one service to your booking.";
  }

  return errors;
}