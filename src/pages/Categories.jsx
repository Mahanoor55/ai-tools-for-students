import React from "react";

const Categories = () => {
  const categories = [
    {
      title: "Writing & Content",
      description: "AI tools for writing, rewriting, summarizing and content creation.",
    },
    {
      title: "Study & Education",
      description: "Tools that help students learn, research and understand difficult topics.",
    },
    {
      title: "Image & Design",
      description: "Create images, graphics, presentations and creative designs with AI.",
    },
    {
      title: "Coding & Development",
      description: "AI tools for coding, debugging, explaining and building projects.",
    },
    {
      title: "Productivity",
      description: "Save time with AI tools for everyday work and productivity.",
    },
    {
      title: "Business & Marketing",
      description: "Useful AI tools for marketing, business and professional tasks.",
    },
  ];

  return (
    <div className="categories-page">
      <section className="categories-header">
        <h1>AI Tool Categories</h1>
        <p>
          Find the right AI tools according to your needs.
        </p>
      </section>

      <div className="categories-grid">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <h3>{category.title}</h3>
            <p>{category.description}</p>
            <button>Explore</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;