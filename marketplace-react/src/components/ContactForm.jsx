import { useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

const validators = {
  name(value) {
    const v = value.trim();
    if (v === "") return "Введіть ім'я.";
    if (v.length < 2) return "Ім'я має містити щонайменше 2 символи.";
    return "";
  },
  email(value) {
    const v = value.trim();
    if (v === "") return "Введіть електронну пошту.";
    if (!v.includes("@")) return "Пошта має містити символ «@».";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      return "Введіть коректну адресу, наприклад name@example.com.";
    }
    return "";
  },
  message(value) {
    const v = value.trim();
    if (v === "") return "Введіть повідомлення.";
    if (v.length < 10) return "Повідомлення має містити щонайменше 10 символів.";
    return "";
  },
};

const emptyValues = { name: "", email: "", message: "" };

function ContactForm() {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState(emptyValues);
  const [status, setStatus] = useState({ text: "", type: "" });
  const [sending, setSending] = useState(false);

  // Inline-валідація під час вводу
  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: validators[name](value) }));
  }

  // Клас підсвітки поля: invalid / valid / без класу
  function fieldClass(name) {
    if (errors[name]) return "invalid";
    return values[name].trim() !== "" ? "valid" : "";
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const data = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };

    const newErrors = {
      name: validators.name(values.name),
      email: validators.email(values.email),
      message: validators.message(values.message),
    };
    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) {
      setStatus({ text: "Виправте помилки у формі та спробуйте ще раз.", type: "error" });
      return;
    }

    setSending(true);
    setStatus({ text: "", type: "" });

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Сервер повернув помилку: ${response.status}`);
      }

      const result = await response.json();
      setStatus({
        text: `Дякуємо, ${data.name}! Повідомлення надіслано (id: ${result.id}).`,
        type: "success",
      });
      setValues(emptyValues);
      setErrors(emptyValues);
    } catch (error) {
      console.error("Помилка відправки:", error);
      setStatus({
        text:
          error instanceof TypeError
            ? "Немає з'єднання з інтернетом. Перевірте мережу й спробуйте ще раз."
            : "Не вдалося надіслати повідомлення. Спробуйте пізніше.",
        type: "error",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form id="contact-form" className="form" onSubmit={handleSubmit} noValidate>
      <div className="field field--name">
        <label htmlFor="name">Ваше ім'я:</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Введіть ім'я"
          value={values.name}
          onChange={handleChange}
          className={fieldClass("name")}
        />
        <span className="field-error">{errors.name}</span>
      </div>

      <div className="field field--email">
        <label htmlFor="email">Електронна пошта:</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="example@email.com"
          value={values.email}
          onChange={handleChange}
          className={fieldClass("email")}
        />
        <span className="field-error">{errors.email}</span>
      </div>

      <div className="field field--message">
        <label htmlFor="message">Повідомлення:</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Введіть повідомлення"
          value={values.message}
          onChange={handleChange}
          className={fieldClass("message")}
        />
        <span className="field-error">{errors.message}</span>
      </div>

      <div className="form__actions">
        <div
          className={status.type ? `form-message ${status.type}` : "form-message"}
          role="status"
          aria-live="polite"
        >
          {status.text}
        </div>
        <button className="btn btn--primary" type="submit" disabled={sending}>
          {sending ? "Надсилання…" : "Надіслати"}
        </button>
      </div>
    </form>
  );
}

export default ContactForm;
