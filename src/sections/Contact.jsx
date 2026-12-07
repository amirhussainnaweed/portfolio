import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FiArrowUpRight, FiMail, FiSend } from "react-icons/fi";
import Button from "../Components/Button";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendEmail = (event) => {
    event.preventDefault();

    const templateParams = {
      user_email: email,
      user_message: message,
    };

    emailjs
      .send(
        "service_vw3vboq",
        "template_8pyhebj",
        templateParams,
        "EPgq3vY3AK5VQgPBj",
      )
      .then(() => {
        alert("Email sent!");
        setEmail("");
        setMessage("");
      })
      .catch((err) => {
        console.log("Error:", err);
      });
  };

  return (
    <div className="contactSection responsive mt-[40px]">
      <div className="contactAmbientGlow" />

      <div className="relative z-10 mx-auto grid max-w-[1250px] grid-cols-1 items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div className="flex flex-col justify-center">
          <div className="contactEyebrow flex items-center gap-3">
            <span className="contactEyebrowLine" />
            <span>GET IN TOUCH</span>
          </div>

          <h2 className="contactHeading mt-5 font-Poppins text-4xl font-bold leading-tight tracking-tight sm:text-5xl xl:text-6xl">
            Let&apos;s make your next idea <span>real.</span>
          </h2>

          <p className="contactSubtitle mt-6 max-w-[560px] font-Poppins text-base leading-8 sm:text-lg">
            From seamless web experiences to thoughtful interfaces, I enjoy
            turning clear ideas into useful digital products. Send me a note and
            let&apos;s start the conversation.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="contactInfoCard">
              <div className="contactInfoIcon">
                <FiMail />
              </div>
              <div>
                <p className="contactInfoLabel">LET&apos;S TALK</p>
                <p className="contactInfoText">
                  Use the form to send a message directly to my inbox.
                </p>
              </div>
            </div>

            <div className="contactInfoCard">
              <div className="contactInfoIcon">
                <FiArrowUpRight />
              </div>
              <div>
                <p className="contactInfoLabel">WHAT I CAN HELP WITH</p>
                <p className="contactInfoText">
                  Web development, UI development, and technical mentoring.
                </p>
              </div>
            </div>
          </div>
        </div>

        <form className="contactFormCard" onSubmit={sendEmail}>
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="contactFormKicker">START A CONVERSATION</p>
              <h3 className="contactFormTitle">Tell me about your idea.</h3>
            </div>
            <div className="contactFormMark" aria-hidden="true">
              <FiSend />
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-6">
            <label className="contactFieldGroup" htmlFor="contact-email">
              <span className="contactFormLabel">Email address</span>
              <input
                id="contact-email"
                className="contactField"
                type="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="contactFieldGroup" htmlFor="contact-message">
              <span className="contactFormLabel">Message</span>
              <textarea
                id="contact-message"
                className="contactField min-h-[180px] resize-y"
                placeholder="Tell me a little about what you are building..."
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <p className="contactFormNote">
              I&apos;ll get back to you as soon as I can.
            </p>
            <Button
              type="submit"
              className="contactSubmitButton"
              label={
                <>
                  <span>Send message</span>
                  <FiSend />
                </>
              }
            />
          </div>
        </form>
      </div>
    </div>
  );
}
