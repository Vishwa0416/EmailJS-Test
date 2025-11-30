"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ loading: false, message: null, err: false });

  const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, message: null, err: false });

    try {
      const result = await emailjs.sendForm(serviceID, templateID, formRef.current, publicKey);
      console.log("EmailJS result:", result);
      setStatus({ loading: false, message: "Message sent successfully!", err: false });
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus({ loading: false, message: "Failed to send message. Try again later.", err: true });
    }
  };

  // Common input style with black text
  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    marginTop: "5px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #000000ff",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    color: "#000", // black text
  };

  const labelStyle = {
    color: "#000", // black text for labels
    fontWeight: "500",
    marginBottom: "3px",
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
      <label htmlFor="from_name" style={labelStyle}>Name</label>
      <input
        style={inputStyle}
        required
        type="text"
        id="from_name"
        name="from_name"
        placeholder="Your name"
      />

      <label htmlFor="from_email" style={labelStyle}>Email</label>
      <input
        style={inputStyle}
        required
        type="email"
        id="from_email"
        name="from_email"
        placeholder="you@example.com"
      />

      <label htmlFor="phone" style={labelStyle}>Phone</label>
      <input
        style={inputStyle}
        type="text"
        id="phone"
        name="phone"
        placeholder="+94 7X XXX XXXX"
      />

      <label htmlFor="message" style={labelStyle}>Message</label>
      <textarea
        style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }}
        required
        id="message"
        name="message"
        placeholder="Write your message"
      />

      <button
        type="submit"
        disabled={status.loading}
        style={{
          marginTop: "10px",
          padding: "12px 0",
          borderRadius: "6px",
          border: "none",
          fontSize: "16px",
          cursor: status.loading ? "not-allowed" : "pointer",
          background: "#0070f3",
          color: "#fff",
          fontWeight: "600",
          transition: "background 0.3s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#005bb5")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "#0070f3")}
      >
        {status.loading ? "Sending..." : "Send Message"}
      </button>

      {status.message && (
        <p
          style={{
            color: status.err ? "red" : "green",
            marginTop: "12px",
            fontWeight: "500",
          }}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
