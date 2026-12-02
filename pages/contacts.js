const form = document.querySelector("#contact-form");
const statusBox = document.querySelector("#form-status");
const submitBtn = form?.querySelector('button[type="submit"]');
const btnText = submitBtn?.querySelector(".btn-text");

const STATUS_ICONS = {
  loading: "⏳",
  success: "✓",
  error: "✕"
};

function setStatus(type, message) {
  if (!statusBox) return;

  statusBox.className = `is-visible is-${type}`;
  statusBox.replaceChildren();

  const iconSpan = document.createElement("span");
  iconSpan.className = "status-icon";
  iconSpan.setAttribute("aria-hidden", "true");
  iconSpan.textContent = STATUS_ICONS[type] || "";

  const textSpan = document.createElement("span");
  textSpan.textContent = message;

  statusBox.append(iconSpan, textSpan);
}

if (form && submitBtn && btnText) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const params = {
      name: form.querySelector("#name")?.value.trim() || "",
      email: form.querySelector("#email")?.value.trim() || "",
      interest: form.querySelector("#interest")?.value || "",
      message: form.querySelector("#message")?.value.trim() || ""
    };

    submitBtn.disabled = true;
    btnText.textContent = "Sending...";
    setStatus("loading", "Sending your message...");

    try {
      await emailjs.send("service_50vkhnr", "template_w2285fq", params);
      setStatus("success", "Your message has been sent! We’ll get back to you soon.");
      form.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error", "Failed to send message. Please try again or reach out via Facebook/Email.");
    } finally {
      submitBtn.disabled = false;
      btnText.textContent = "Send Message";
    }
  });
}