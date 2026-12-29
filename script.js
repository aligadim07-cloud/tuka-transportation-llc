const quoteForm = document.getElementById("quoteForm");
const formStatus = document.getElementById("formStatus");

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(quoteForm);
  const name = String(data.get("name")).trim();
  const email = String(data.get("email")).trim();
  const phone = String(data.get("phone")).trim();
  const from = String(data.get("from")).trim();
  const to = String(data.get("to")).trim();
  const details = String(data.get("details")).trim();

  const subject = `Freight quote request from ${name}`;
  const body = [
    "Tuka Transportation LLC,",
    "",
    "I would like to request a freight quote.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Pickup: ${from}`,
    `Delivery: ${to}`,
    "",
    "Message:",
    details
  ].join("\n");

  formStatus.textContent = `Opening your email app to send the message to Tuka Transportation LLC...`;
  window.location.href = `mailto:tuka.transportation1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
