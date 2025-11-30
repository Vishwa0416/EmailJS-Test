// pages/index.js
import Head from "next/head";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <>
      <Head>
        <title>Contact Form - EmailJS</title>
      </Head>
          <ContactForm />
    </>
  );
}
