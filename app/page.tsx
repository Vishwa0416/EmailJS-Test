// pages/index.js
import Head from "next/head";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <>
      <Head>
        <title>Contact Form - EmailJS</title>
      </Head>

      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f5f6fa",
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            maxWidth: 600,
            width: "100%",
            background: "#fff",
            padding: "30px 35px",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              fontSize: "28px",
              marginBottom: 5,
              color: "#000000ff",
            }}
          >
            Contact Admin
          </h1>

          <p
            style={{
              textAlign: "center",
              marginBottom: 25,
              color: "#000000ff",
              fontSize: "15px",
            }}
          >
            Enter your details and hit <strong>Send</strong>, your message will be delivered via EmailJS.
          </p>

          <ContactForm />
        </div>
      </main>
    </>
  );
}
