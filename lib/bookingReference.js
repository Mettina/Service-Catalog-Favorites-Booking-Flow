export function createBookingReference() {
  return "BK-" + Date.now().toString().slice(-6);
}
