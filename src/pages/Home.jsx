import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBolt,
  FaCheck,
  FaChartLine,
  FaCode,
  FaGem,
  FaHeadset,
  FaLightbulb,
  FaPenNib,
  FaPlayCircle,
  FaRocket,
  FaShieldAlt,
  FaStar,
  FaUsers,
} from "react-icons/fa";
import "../styles/Home.css";

export default function Home() {
  const [index, setIndex] = useState(0);
  const words = ["Graphic Design", "Web Development", "Branding Strategy", "ICT Consulting"];

  const services = [
    {
      icon: <FaPenNib />,
      title: "Brand Identity & Design",
      description: "Logos, packaging, social assets, and visual systems that help brands look premium and memorable.",
    },
    {
      icon: <FaCode />,
      title: "Website & App Development",
      description: "High-converting websites and digital platforms built for speed, clarity, and business growth.",
    },
    {
      icon: <FaChartLine />,
      title: "Digital Marketing",
      description: "Campaign strategy, content direction, and performance optimization that turn attention into action.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Business IT Support",
      description: "Reliable digital infrastructure, software setup, and technical guidance for everyday business operations.",
    },
  ];

  const highlights = [
    { value: "500+", label: "Projects launched" },
    { value: "96%", label: "Client retention" },
    { value: "24/7", label: "Support team" },
    { value: "5.0/5", label: "Average rating" },
  ];

  const process = [
    "Discovery & strategy",
    "Creative direction",
    "Production & build",
    "Launch & optimization",
  ];

  const testimonials = [
    {
      name: "Gisele M.",
      role: "Founder, Kigali Studio",
      quote: "A Better-T transformed our brand identity and gave us a polished digital presence that immediately improved customer trust.",
    },
    {
      name: "Patrick K.",
      role: "Operations Lead, Rwanda Group",
      quote: "Their team delivered a professional website and meaningful design system that helped us present our business with confidence.",
    },
    {
      name: "Aline N.",
      role: "Business Owner",
      quote: "Fast, creative, and highly strategic. They understand how to connect design, technology, and growth into one clear experience.",
    },
  ];

  const portfolio = [
    { name: "Luxury Brand Identity", tag: "Brand Design" },
    { name: "Business Website Redesign", tag: "Web Experience" },
    { name: "Startup Launch Kit", tag: "Marketing" },
    { name: "Digital Product System", tag: "UX / UI" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div className="landing-wrapper">
      <section className="hero-v5">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-container">
          <div className="hero-badge">
            <FaStar />
            <span>#1 Creative Agency in Rwanda</span>
          </div>

          <h1 className="hero-h1">
            We build brands with
            <span className="gold-gradient">{words[index]}</span>
            that move people to act.
          </h1>

          <p className="hero-p">
            We help businesses grow through premium design, modern web experiences, and strategic digital systems that look sharp and perform even better.
          </p>

          <div className="hero-btns">
            <Link to="/contact" className="btn-primary-gold">
              Book a free consultation
            </Link>
            <Link to="/services" className="btn-secondary-dark">
              Explore services
            </Link>
          </div>

          <div className="hero-trust">
            <div className="stars-group" aria-label="5 star rating">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>5.0 Rating for creativity, reliability, and business impact.</p>
          </div>
        </div>

        <div className="hero-showcase" aria-label="Agency showcase">
          <div className="showcase-card main-card">
            <div className="card-header">
              <span className="live-dot" />
              Growth dashboard
            </div>
            <div className="metric-row">
              <div>
                <small>Traffic growth</small>
                <strong>+182%</strong>
              </div>
              <div className="chart-bars">
                <span style={{ height: "42%" }} />
                <span style={{ height: "68%" }} />
                <span style={{ height: "52%" }} />
                <span style={{ height: "86%" }} />
                <span style={{ height: "100%" }} />
              </div>
            </div>
            <div className="pill-row">
              <span>Branding</span>
              <span>Web</span>
              <span>Marketing</span>
            </div>
          </div>

          <div className="showcase-card floating-card one">
            <FaRocket />
            <div>
              <strong>Launch Ready</strong>
              <small>Fast delivery</small>
            </div>
          </div>

          <div className="showcase-card floating-card two">
            <FaUsers />
            <div>
              <strong>+500 Clients</strong>
              <small>Across Rwanda</small>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        {highlights.map((item) => (
          <div className="trust-item" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="features-v5">
        <div className="section-title">
          <span className="tag">Why choose us</span>
          <h2>Creative systems designed for growth</h2>
        </div>

        <div className="feat-grid-v5">
          <div className="feat-box">
            <div className="feat-icon-bg">
              <FaBolt />
            </div>
            <h3>Fast execution</h3>
            <p>We move quickly without sacrificing quality, so your business can launch with confidence.</p>
          </div>
          <div className="feat-box active-feat">
            <div className="feat-icon-bg">
              <FaGem />
            </div>
            <h3>Premium quality</h3>
            <p>Every detail is crafted with a premium standard that feels modern, clear and credible.</p>
          </div>
          <div className="feat-box">
            <div className="feat-icon-bg">
              <FaHeadset />
            </div>
            <h3>Support that stays</h3>
            <p>From the first concept to post-launch support, we remain close to your goals and growth.</p>
          </div>
        </div>
      </section>

      <section className="what-we-do-v5">
        <div className="wwd-container">
          <div className="wwd-left">
            <span className="tag">What we do</span>
            <h2>We turn ideas into bold digital experiences.</h2>
            <p>
              We combine strategy, creativity, and technology to help startups, growing businesses, and brands stand out in a crowded market.
            </p>
            <ul className="wwd-list">
              {[
                "Custom websites and digital platforms",
                "Brand identity and visual storytelling",
                "Marketing assets and growth-focused design",
              ].map((item) => (
                <li key={item}>
                  <FaCheck />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="wwd-right">
            <div className="wwd-card">
              <FaLightbulb />
              <h4>Strategy</h4>
              <p>Clear direction for visibility, positioning and customer trust.</p>
            </div>
            <div className="wwd-card">
              <FaCode />
              <h4>Development</h4>
              <p>Technology built to be elegant, responsive and conversion-ready.</p>
            </div>
            <div className="wwd-card">
              <FaPenNib />
              <h4>Branding</h4>
              <p>Visual systems that feel premium and memorable at every touchpoint.</p>
            </div>
            <div className="wwd-card">
              <FaRocket />
              <h4>Growth</h4>
              <p>Design and content that keep your business moving forward.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="services-showcase">
        <div className="section-title">
          <span className="tag">Our services</span>
          <h2>Everything your brand needs to look sharp and grow fast</h2>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to="/services" className="inline-link">
                Learn more <FaArrowRight />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="process-v5">
        <div className="section-title">
          <span className="tag">Our process</span>
          <h2>Simple steps. Strong outcomes.</h2>
        </div>

        <div className="process-grid">
          {process.map((step, index) => (
            <div className="process-step" key={step}>
              <div className="step-number">0{index + 1}</div>
              <h3>{step}</h3>
              <p>
                We align on goals, define direction, and turn insights into a clear growth-ready experience.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="portfolio-v5">
        <div className="section-title">
          <span className="tag">Recent work</span>
          <h2>Designed for brands that want to stand out</h2>
        </div>

        <div className="portfolio-grid">
          {portfolio.map((item) => (
            <div className="portfolio-card" key={item.name}>
              <div className="portfolio-visual" />
              <div className="portfolio-body">
                <span>{item.tag}</span>
                <h3>{item.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials-v5">
        <div className="section-title">
          <span className="tag">Client feedback</span>
          <h2>Trusted by ambitious businesses</h2>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <div className="testimonial-card" key={testimonial.name}>
              <div className="quote-mark">“</div>
              <p>{testimonial.quote}</p>
              <div className="person-box">
                <div className="avatar">{testimonial.name.charAt(0)}</div>
                <div>
                  <strong>{testimonial.name}</strong>
                  <small>{testimonial.role}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-banner">
        <div>
          <span className="tag">Let’s build your next chapter</span>
          <h2>Ready to make your brand look premium and perform better?</h2>
        </div>
        <Link to="/contact" className="btn-primary-gold">
          Start your project <FaArrowRight />
        </Link>
      </section>
    </div>
  );
}
