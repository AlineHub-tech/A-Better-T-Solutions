import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane, FaWhatsapp, FaArrowRight } from "react-icons/fa";
import "../styles/Contact.css";

export default function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `[A Better-T website] ${formData.get("subject")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      formData.get("message"),
    ].join("\n");
    window.location.href = `mailto:abettertomorrowf@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="contact-page-wrapper">
      {/* 1. HERO SECTION */}
      <section className="contact-hero">
        <div className="container">
          <span className="pro-tag">Get In Touch</span>
          <h1>Let's Build Something <br /> <span className="gold-text">Great Together</span></h1>
          <p>Have a project in mind or just want to say hi? We'd love to hear from you.</p>
        </div>
      </section>

      {/* 2. CONTACT CONTENT */}
      <section className="contact-content">
        <div className="container grid-contact">
          
          {/* LEFT SIDE: INFO */}
          <div className="contact-info-card">
            <div className="info-item">
              <div className="info-icon"><FaPhoneAlt /></div>
              <div className="info-text">
                <h4>Call Us</h4>
                <a href="tel:+250796023452">+250 796 023 452</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon"><FaEnvelope /></div>
              <div className="info-text">
                <h4>Email Us</h4>
                <a href="mailto:abettertomorrowf@gmail.com">abettertomorrowf@gmail.com</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon"><FaMapMarkerAlt /></div>
              <div className="info-text">
                <h4>Visit Us</h4>
                <a href="https://maps.google.com/?q=Batsinda,Kigali,Rwanda" target="_blank" rel="noreferrer">Kigali, Rwanda (Batsinda)</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon"><FaClock /></div>
              <div className="info-text">
                <h4>Working Hours</h4>
                <p>Mon - Sat: 8:00 AM - 9:00 PM</p>
              </div>
            </div>

            <div className="whatsapp-box">
              <h4>Direct Chat</h4>
              <p>For faster response, chat with our experts on WhatsApp.</p>
              <a href="https://wa.me/250796023452?text=Hello%20A%20Better-T%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project." className="btn-wa" target="_blank" rel="noreferrer">
                <FaWhatsapp /> Chat Now
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: FORM */}
          <div className="contact-form-card">
            <h3 className="form-title">Send Us a Message</h3>
            <p className="form-intro">Share a few details and your email app will open with a message ready to send.</p>
            <form className="pro-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name">Full Name</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="e.g. John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="example@mail.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="contact-subject">What can we help with?</label>
                <select id="contact-subject" name="subject" defaultValue="Graphic Design">
                  <option>Graphic Design</option>
                  <option>Web Development</option>
                  <option>Store Inquiry</option>
                  <option>Digital Marketing</option>
                  <option>Business IT Support</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Your Message</label>
                <textarea id="contact-message" name="message" rows="5" placeholder="Tell us a little about your project..." required></textarea>
              </div>
              <button type="submit" className="btn-submit">
                Send Message <FaPaperPlane />
              </button>
            </form>
          </div>

        </div>
      </section>

      <section className="contact-next-step">
        <div className="container next-step-inner">
          <div>
            <span className="pro-tag">Not sure where to start?</span>
            <h2>Tell us what you’re trying to achieve.</h2>
            <p>We’ll help you identify the right service and a practical next step.</p>
          </div>
          <a href="https://wa.me/250796023452?text=Hello%20A%20Better-T%20Solutions%2C%20I%20need%20help%20choosing%20a%20service." className="btn-next-step" target="_blank" rel="noreferrer">
            Chat with our team <FaArrowRight />
          </a>
        </div>
      </section>
    </div>
  );
}
