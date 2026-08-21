import React from "react";

const About = () => {
  return (
    <div className="about-page">
      <section className="about-header">
        <h1>About AI Tools Hub</h1>
        <p>
          A simple platform to discover useful AI tools in one place.
        </p>
      </section>

      <section className="about-content">
        <div className="about-card">
          <h2>Our Purpose</h2>
          <p>
            AI Tools Hub helps students, beginners, creators, and professionals
            discover AI tools that can make their everyday work easier.
          </p>
        </div>

        <div className="about-card">
          <h2>What We Offer</h2>
          <p>
            We organize AI tools into different categories so users can quickly
            find the right tool for writing, studying, coding, designing,
            productivity, and business.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Vision</h2>
          <p>
            Our goal is to make AI easier to understand and accessible for
            everyone, especially students and beginners.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;