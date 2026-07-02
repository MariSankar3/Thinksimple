"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  // Mobile Nav State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState(null);

  // Pricing Calculator State
  const basePrice = 3000;
  const [calcAddons, setCalcAddons] = useState({
    extraPages: false,
    ecommerce: false,
    premiumSeo: false,
    cmsPanel: false,
  });

  const addonPrices = {
    extraPages: 1500,
    ecommerce: 3000,
    premiumSeo: 1000,
    cmsPanel: 2500,
  };

  const toggleAddon = (key) => {
    setCalcAddons((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const calculateTotal = () => {
    let total = basePrice;
    if (calcAddons.extraPages) total += addonPrices.extraPages;
    if (calcAddons.ecommerce) total += addonPrices.ecommerce;
    if (calcAddons.premiumSeo) total += addonPrices.premiumSeo;
    if (calcAddons.cmsPanel) total += addonPrices.cmsPanel;
    return total;
  };

  // Contact Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    websiteType: "landing-page",
    message: "",
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      const projectLabels = {
        "landing-page": "Single Page Website (₹3,000)",
        "ecommerce": "E-commerce Shop (+₹3,000)",
        "corporate": "Multi-page Business (+₹1,500)",
        "custom": "Other Custom Setup",
      };
      const projectType = projectLabels[formData.websiteType] || formData.websiteType;
      const whatsappMessage = `Hi Thinksimple! I'd like to inquire about a website.%0A%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Email:* ${encodeURIComponent(formData.email)}%0A*Project Type:* ${encodeURIComponent(projectType)}%0A*Brief:* ${encodeURIComponent(formData.message || "N/A")}`;
      window.open(`https://wa.me/917708625168?text=${whatsappMessage}`, "_blank");
      setFormSubmitted(true);
    }
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "What exactly is included in the ₹3,000 package?",
      answer: "The ₹3,000 package is our core launch offer. It includes a professionally designed single-page website, 100% responsive for all devices (mobile, tablet, desktop), speed optimization, basic SEO setup, integration with your social media, a functioning contact or booking form, and free setup on your domain and hosting.",
    },
    {
      question: "How long does it take to build and launch my website?",
      answer: "We value speed. A standard single-page website under the launch offer is designed, developed, and launched within 3 to 5 business days, provided we receive all text, logos, and images from your end.",
    },
    {
      question: "Do you provide hosting and domains?",
      answer: "We help you set up hosting and register a domain name (usually costing ₹800 - ₹2,500/year depending on providers like Hostinger or GoDaddy). We guide you through buying it in your own name so you retain 100% ownership, and we link it up for free.",
    },
    {
      question: "Can I update the website content myself later?",
      answer: "Absolutely! We build websites with clean code structure. If you add our 'Admin CMS Panel' add-on, you will get a simple dashboard to update images, text, and pricing easily without writing code. Otherwise, we offer affordable maintenance packages starting at just ₹500/month.",
    },
    {
      question: "Is the website truly SEO-friendly?",
      answer: "Yes, 100%. We code using Semantic HTML tags, optimize all images, structure page headers (H1, H2, H3) logically, write search-engine-readable schemas, and generate sitemaps/robots files to ensure search engines index your brand quickly.",
    },
  ];

  return (
    <>
      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/917708625168?text=Hi%20Thinksimple,%20I'm%20interested%20in%20building%20a%20website!"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Contact us on WhatsApp"
        id="whatsapp-cta"
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>

      {/* Header & Navigation */}
      <header className="header">
        <div className="container header-container">
          <a href="#" className="logo-wrapper">
            <Image
              src="/logo2.png"
              alt="Thinksimple Logo"
              width={40}
              height={40}
              className="logo-img"
              priority
            />
            <span className="logo-text">Thinksimple</span>
          </a>

          {/* Navigation Menu */}
          <nav className={`nav ${mobileMenuOpen ? "open" : ""}`} id="main-navigation">
            <a
              href="#why-us"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Why Us
            </a>
            <a
              href="#portfolio"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Our Work
            </a>
            <a
              href="#pricing"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </a>
            <a
              href="#process"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Process
            </a>
            <a
              href="#faq"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              FAQs
            </a>
            <a
              href="#contact"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
          </nav>

          <div className="header-cta">
            <a href="#contact" className="btn btn-primary btn-sm">
              Get Started
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            className={`mobile-nav-toggle ${mobileMenuOpen ? "open" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        {/* Hero Section */}
        <section className="hero-section" id="hero">
          <div className="hero-mesh"></div>
          <div className="container hero-container">
            <div className="hero-content">
              <div className="hero-badge">
                <span></span> Launch Special Offer: Save 70%
              </div>
              <h1 className="hero-title">
                Stunning Website. <br />
                Built simple. <br />
                <span>Just ₹3,000.</span>
              </h1>
              <p className="hero-description">
                Elevate your brand with a premium, lightning-fast, and responsive custom website designed by professionals. No templates. No hidden fees. Just clean code that converts.</p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  Start Your Project
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
                <a href="#portfolio" className="btn btn-secondary">
                  View Our Portfolio
                </a>
              </div>
            </div>

            {/* Showcase Visual Graphic */}
            <div className="hero-visual">
              <div className="glow-backdrop"></div>
              <div className="mockup-window">
                <div className="mockup-header">
                  <div className="dot dot-red"></div>
                  <div className="dot dot-yellow"></div>
                  <div className="dot dot-green"></div>
                </div>
                <div className="mockup-body">
                  <div className="preview-grid">
                    <div className="preview-sidebar">
                      <div className="preview-bar active"></div>
                      <div className="preview-bar"></div>
                      <div className="preview-bar"></div>
                      <div className="preview-bar"></div>
                    </div>
                    <div className="preview-main">
                      <div className="preview-card">
                        <div className="preview-title"></div>
                        <div className="preview-line"></div>
                        <div className="preview-line-short"></div>
                      </div>
                      <div className="preview-chart">
                        <div className="chart-column chart-column-1"></div>
                        <div className="chart-column chart-column-2"></div>
                        <div className="chart-column chart-column-3"></div>
                        <div className="chart-column chart-column-4"></div>
                        <div className="chart-column chart-column-5"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Agency Value Props (Why Thinksimple?) */}
        <section className="section section-dark" id="why-us">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Features</span>
              <h2 className="section-title">
                Websites Built for <span>High Performance</span>
              </h2>
              <p className="section-subtitle">
                We focus on what actually drives sales and credibility for your business: speed, design elegance, and simplicity.
              </p>
            </div>

            <div className="features-grid">
              {/* Feature 1 */}
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <h3 className="feature-title">Lightning-Fast Speed</h3>
                <p className="feature-desc">
                  Optimized assets and clean semantic code guarantee a 90+ PageSpeed score. Fast websites rank better on Google and retain users.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </div>
                <h3 className="feature-title">Fully Responsive</h3>
                <p className="feature-desc">
                  Your site will look absolutely stunning on iPhones, Androids, tablets, and wide screens. Seamless UX across all viewports.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <h3 className="feature-title">SEO Optimization</h3>
                <p className="feature-desc">
                  Engineered from the ground up for SEO. Semantic structures, schemas, and metadata are baked in to help you rank instantly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Showcase Section */}
        <section className="section" id="portfolio">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Portfolio</span>
              <h2 className="section-title">
                Explore Our <span>Recent Work</span>
              </h2>
              <p className="section-subtitle">
                We've designed websites across various sectors. Here's a glimpse of our crafted modern digital experiences.
              </p>
            </div>

            <div className="portfolio-grid">
              {/* Portfolio Item 1 */}
              <div className="portfolio-card">
                <div className="portfolio-img-container">
                  <Image
                    src="/assets/portfolio-1.png"
                    alt="SaaS Platform Web Design Mockup"
                    fill
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay"></div>
                  <div className="portfolio-info">
                    <div className="portfolio-category">SaaS / Web App</div>
                    <h3 className="portfolio-project-title">ApexAnalytics</h3>
                    <p className="portfolio-desc">Modern analytics dashboard interface showing real-time stats.</p>
                  </div>
                </div>
              </div>

              {/* Portfolio Item 2 */}
              <div className="portfolio-card">
                <div className="portfolio-img-container">
                  <Image
                    src="/assets/portfolio-2.png"
                    alt="Premium E-commerce Showcase Mockup"
                    fill
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay"></div>
                  <div className="portfolio-info">
                    <div className="portfolio-category">E-commerce</div>
                    <h3 className="portfolio-project-title">Chronos Store</h3>
                    <p className="portfolio-desc">Minimalist layout for a luxury watch and gadget retailer.</p>
                  </div>
                </div>
              </div>

              {/* Portfolio Item 3 */}
              <div className="portfolio-card">
                <div className="portfolio-img-container">
                  <Image
                    src="/assets/portfolio-3.png"
                    alt="Creative Portfolio Website Mockup"
                    fill
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay"></div>
                  <div className="portfolio-info">
                    <div className="portfolio-category">Agency / Creative</div>
                    <h3 className="portfolio-project-title">Vivid Agency</h3>
                    <p className="portfolio-desc">Dynamic abstract shapes & bold typography showcasing artwork.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Urgency & Interactive Calculator */}
        <section className="section section-dark pricing-section" id="pricing">
          <div className="pricing-mesh"></div>
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Pricing</span>
              <h2 className="section-title">
                Simple Pricing. <span>No Surprises.</span>
              </h2>
              <p className="section-subtitle">
                Launch your website with our special promotional tier, and scale it up with custom add-ons as your company grows.
              </p>
            </div>

            <div className="pricing-layout">
              {/* Core Package Card */}
              <div className="pricing-card-highlight">
                <div className="pricing-badge">Launch Special</div>
                <div className="pricing-card-header">
                  <h3 className="price-title">Startup Landing Page</h3>
                  <div className="price-amount">
                    ₹3,000<span>/one-time</span>
                  </div>
                  <p className="price-sub">Everything you need to launch online</p>
                </div>
                <div className="price-features-list">
                  <div className="price-feature-item">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Premium Single Page Layout</span>
                  </div>
                  <div className="price-feature-item">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>100% Mobile & Tablet Optimized</span>
                  </div>
                  <div className="price-feature-item">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Contact / Project Inquiry Form</span>
                  </div>
                  <div className="price-feature-item">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>SEO Ready & Structured Schema.org</span>
                  </div>
                  <div className="price-feature-item">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Fast Delivery (3-5 Days)</span>
                  </div>
                  <div className="price-feature-item">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>1 Month Free Support & Edits</span>
                  </div>
                </div>
                <a href="#contact" className="btn btn-primary price-action">
                  Get Started Now
                </a>
                <div className="price-urgency">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>Limited Time Offer:</span> 3 design slots left this week.
                </div>
              </div>

              {/* Dynamic Addon Calculator */}
              <div className="calculator-box">
                <h3 className="calc-title">Customize Your Package</h3>
                <p className="calc-desc">
                  Select extra modules to tailor the site specifically for your brand. Watch the estimate update live below.
                </p>

                <div className="calc-options-group">
                  {/* Option 1 */}
                  <div
                    className={`calc-option-row ${
                      calcAddons.extraPages ? "selected" : ""
                    }`}
                    onClick={() => toggleAddon("extraPages")}
                  >
                    <div className="calc-info">
                      <div className="checkbox-custom">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="4"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div>
                        <div className="calc-label">Multi-page Addition</div>
                        <div className="calc-sublabel">Add up to 3 extra sub-pages</div>
                      </div>
                    </div>
                    <div className="calc-price">+₹{addonPrices.extraPages}</div>
                  </div>

                  {/* Option 2 */}
                  <div
                    className={`calc-option-row ${
                      calcAddons.ecommerce ? "selected" : ""
                    }`}
                    onClick={() => toggleAddon("ecommerce")}
                  >
                    <div className="calc-info">
                      <div className="checkbox-custom">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="4"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div>
                        <div className="calc-label">E-commerce Integration</div>
                        <div className="calc-sublabel">Shopping cart & secure checkout</div>
                      </div>
                    </div>
                    <div className="calc-price">+₹{addonPrices.ecommerce}</div>
                  </div>

                  {/* Option 3 */}
                  <div
                    className={`calc-option-row ${
                      calcAddons.premiumSeo ? "selected" : ""
                    }`}
                    onClick={() => toggleAddon("premiumSeo")}
                  >
                    <div className="calc-info">
                      <div className="checkbox-custom">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="4"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div>
                        <div className="calc-label">Advanced SEO Package</div>
                        <div className="calc-sublabel">In-depth keyword config & audit</div>
                      </div>
                    </div>
                    <div className="calc-price">+₹{addonPrices.premiumSeo}</div>
                  </div>

                  {/* Option 4 */}
                  <div
                    className={`calc-option-row ${
                      calcAddons.cmsPanel ? "selected" : ""
                    }`}
                    onClick={() => toggleAddon("cmsPanel")}
                  >
                    <div className="calc-info">
                      <div className="checkbox-custom">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="4"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div>
                        <div className="calc-label">Admin CMS Dashboard</div>
                        <div className="calc-sublabel">Manage text & photos on your own</div>
                      </div>
                    </div>
                    <div className="calc-price">+₹{addonPrices.cmsPanel}</div>
                  </div>
                </div>

                <div className="calc-summary">
                  <div className="calc-total-label">Estimated Total</div>
                  <div className="calc-total-amount">
                    ₹{calculateTotal().toLocaleString("en-IN")}
                    <span>/one-time</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Step Simple Process */}
        <section className="section" id="process">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Process</span>
              <h2 className="section-title">
                Three Steps to <span>Launch</span>
              </h2>
              <p className="section-subtitle">
                We keep the process extremely straightforward so you can save time and focus on running your business.
              </p>
            </div>

            <div className="process-timeline">
              {/* Step 1 */}
              <div className="process-step">
                <div className="process-num-wrapper">
                  <div className="process-num">01</div>
                  <div className="process-line"></div>
                </div>
                <h3 className="process-step-title">Share Your Brief</h3>
                <p className="process-step-desc">
                  Tell us your brand name, send your logo (if you have one), and explain your business goal. We will guide you through picking your design aesthetic.
                </p>
              </div>

              {/* Step 2 */}
              <div className="process-step">
                <div className="process-num-wrapper">
                  <div className="process-num">02</div>
                  <div className="process-line"></div>
                </div>
                <h3 className="process-step-title">Design & Review</h3>
                <p className="process-step-desc">
                  We build your custom design from scratch. We showcase a live development preview link and incorporate your feedback and revisions.
                </p>
              </div>

              {/* Step 3 */}
              <div className="process-step">
                <div className="process-num-wrapper">
                  <div className="process-num">03</div>
                  <div className="process-line"></div>
                </div>
                <h3 className="process-step-title">Go Live & Scale</h3>
                <p className="process-step-desc">
                  We link your custom domain, set up high-speed hosting with free SSL security, compile site assets, submit sitemaps to Google, and publish the site!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        <section className="section section-dark" id="faq">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">FAQs</span>
              <h2 className="section-title">
                Frequently Asked <span>Questions</span>
              </h2>
              <p className="section-subtitle">
                Clear answers to common questions about our website making package and process.
              </p>
            </div>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`faq-item ${activeFaq === index ? "active" : ""}`}
                >
                  <button
                    className="faq-question-btn"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={activeFaq === index}
                  >
                    <span className="faq-question">{faq.question}</span>
                    <span className="faq-icon-box">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className="faq-answer-wrapper"
                    style={{
                      maxHeight: activeFaq === index ? "300px" : "0",
                    }}
                  >
                    <div className="faq-answer">{faq.answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Project Brief Form */}
        <section className="section" id="contact">
          <div className="container">
            <div className="contact-layout">
              <div className="contact-info-panel">
                <h2 className="contact-text-heading">
                  Let's Create Something <span>Special</span> Together.
                </h2>
                <p className="contact-desc">
                  Have a question or ready to build your web presence? Send us a brief message, and we'll reply within 12 hours.
                </p>

                <div className="contact-details">
                  <div className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div>
                      <div className="contact-detail-title">Send Email</div>
                      <a href="mailto:sathishsankar046@gmail.com" className="contact-detail-value">sathishsankar046@gmail.com</a>
                    </div>
                  </div>

                  <div className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div>
                      <div className="contact-detail-title">Call / WhatsApp</div>
                      <a href="tel:+917708625168" className="contact-detail-value">+91 77086 25168</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Container */}
              <div className="contact-form-box">
                {!formSubmitted ? (
                  <form onSubmit={handleFormSubmit} className="contact-form">
                    <div className="form-group-row">
                      <div className="form-group">
                        <label htmlFor="name-input" className="form-label">
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="name-input"
                          name="name"
                          className="form-input"
                          placeholder="Your Name"
                          required
                          value={formData.name}
                          onChange={handleFormChange}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="email-input" className="form-label">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email-input"
                          name="email"
                          className="form-input"
                          placeholder="yourname@gmail.com"
                          required
                          value={formData.email}
                          onChange={handleFormChange}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="type-select" className="form-label">
                        Project Type
                      </label>
                      <select
                        id="type-select"
                        name="websiteType"
                        className="form-select"
                        value={formData.websiteType}
                        onChange={handleFormChange}
                      >
                        <option value="landing-page">Single Page Website (₹3,000)</option>
                        <option value="ecommerce">E-commerce Shop (+₹3,000)</option>
                        <option value="corporate">Multi-page Business (+₹1,500)</option>
                        <option value="custom">Other Custom Setup</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message-textarea" className="form-label">
                        Project Brief / Vision
                      </label>
                      <textarea
                        id="message-textarea"
                        name="message"
                        className="form-textarea"
                        placeholder="Tell us briefly what your business is about and your ideas..."
                        value={formData.message}
                        onChange={handleFormChange}
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary form-submit-btn">
                      Send Inquiry
                    </button>
                  </form>
                ) : (
                  <div className="success-state">
                    <div className="success-icon-box">
                      <svg
                        width="36"
                        height="36"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 className="success-title">Inquiry Received!</h3>
                    <p className="success-text">
                      Thank you, {formData.name}. We've received your request and will reach out to you via {formData.email} within 12 hours with a design draft proposal.
                    </p>
                    <button
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          websiteType: "landing-page",
                          message: "",
                        });
                      }}
                      className="btn btn-secondary"
                    >
                      Send Another Message
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <a href="#" className="logo-wrapper">
                <Image
                  src="/logo2.png"
                  alt="Thinksimple Logo"
                  width={32}
                  height={32}
                  className="logo-img"
                />
                <span className="logo-text">Thinksimple</span>
              </a>
              <p className="footer-desc">
                Providing high-converting, lightning-fast digital solutions for startups and brands worldwide. Custom designs starting at ₹3,000.
              </p>
              <div className="footer-socials">
                <a href="#" className="social-link" aria-label="Twitter link">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                  </svg>
                </a>
                <a href="#" className="social-link" aria-label="LinkedIn link">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                
              </div>
            </div>

            <div>
              <h4 className="footer-col-title">Navigation</h4>
              <ul className="footer-links-list">
                <li className="footer-link-item">
                  <a href="#hero">Home</a>
                </li>
                <li className="footer-link-item">
                  <a href="#why-us">Why Us</a>
                </li>
                <li className="footer-link-item">
                  <a href="#portfolio">Our Work</a>
                </li>
                <li className="footer-link-item">
                  <a href="#pricing">Pricing</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Resources</h4>
              <ul className="footer-links-list">
                <li className="footer-link-item">
                  <a href="#process">Our Process</a>
                </li>
                <li className="footer-link-item">
                  <a href="#faq">FAQs</a>
                </li>
                <li className="footer-link-item">
                  <a href="#contact">Contact</a>
                </li>
                <li className="footer-link-item">
                  <a href="#pricing">Addons</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">
              © {new Date().getFullYear()} Thinksimple. All rights reserved. Built with precision.
            </p>
            <div className="footer-policy-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
