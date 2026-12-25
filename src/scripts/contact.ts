const form = document.querySelector<HTMLFormElement>('form[name="contact"]');
const status = document.querySelector<HTMLElement>("#contact-status");
if (form && status) {
  const send = form.querySelector("button")!;
  const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    'input:not([type="hidden"]), textarea',
  );
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (send.disabled) return;
    send.disabled = true;
    fields.forEach((field) => (field.readOnly = true));
    status.textContent = "Sending…";
    try {
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => body.set(key, String(value)));
      const response = await fetch("/", { method: "POST", body });
      if (!response.ok) throw new Error("Contact request failed");
      form.reset();
      status.textContent = "Thanks, your message was sent.";
    } catch {
      status.textContent = "Your message couldn’t be sent. Please try again.";
    } finally {
      fields.forEach((field) => (field.readOnly = false));
      send.disabled = false;
    }
  });
}

export {};
