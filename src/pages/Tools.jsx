import { useState } from "react";

function Tools() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const tools = [
    {
      name: "ChatGPT",
      category: "AI Assistant",
      icon: "C",
      rating: "4.9",
      description:
        "A powerful AI assistant for learning, writing, coding, brainstorming and everyday questions.",
      url: "https://chatgpt.com/",
    },
    {
      name: "Gemini",
      category: "AI Assistant",
      icon: "G",
      rating: "4.8",
      description:
        "AI assistance for research, writing, learning, productivity and creative tasks.",
      url: "https://gemini.google.com/",
    },
    {
      name: "Canva",
      category: "Design",
      icon: "C",
      rating: "4.8",
      description:
        "Create presentations, graphics, social media posts and visual content with ease.",
      url: "https://www.canva.com/",
    },
    {
      name: "Grammarly",
      category: "Writing",
      icon: "G",
      rating: "4.7",
      description:
        "Improve grammar, spelling, clarity and overall writing quality with AI-powered assistance.",
      url: "https://www.grammarly.com/",
    },
    {
      name: "Perplexity",
      category: "Research",
      icon: "P",
      rating: "4.7",
      description:
        "Search, research and discover information with AI-powered answers and sources.",
      url: "https://www.perplexity.ai/",
    },
    {
      name: "GitHub Copilot",
      category: "Coding",
      icon: "G",
      rating: "4.8",
      description:
        "AI-powered coding assistance that helps developers write and understand code faster.",
      url: "https://github.com/features/copilot",
    },
    {
      name: "Notion AI",
      category: "Productivity",
      icon: "N",
      rating: "4.6",
      description:
        "Organize notes, summarize information and improve productivity with AI.",
      url: "https://www.notion.com/product/ai",
    },
    {
      name: "QuillBot",
      category: "Writing",
      icon: "Q",
      rating: "4.6",
      description:
        "Paraphrase, summarize and improve your writing with AI-powered tools.",
      url: "https://quillbot.com/",
    },
  ];

  const categories = [
    "All",
    "AI Assistant",
    "Writing",
    "Research",
    "Design",
    "Coding",
    "Productivity",
  ];

  const filteredTools = tools.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || tool.category === category;

    return matchesSearch && matchesCategory;
  });

  const visitTool = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="tools-page">

      {/* =========================
          TOOLS HERO
      ========================= */}
      <section className="tools-hero">
        <div className="tools-hero-content">

          <span className="hero-badge">
            AI Tools Directory
          </span>

          <h1>
            Discover the right
            <span> AI tool for you</span>
          </h1>

          <p>
            Explore useful AI tools for studying, writing, research,
            design, coding and productivity.
          </p>

        </div>
      </section>

      {/* =========================
          SEARCH & FILTERS
      ========================= */}
      <section className="tools-section">

        <div className="tools-controls">

          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search AI tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="category-filters">

            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={
                  category === item
                    ? "category-filter active"
                    : "category-filter"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}

          </div>

        </div>

        {/* =========================
            RESULTS HEADER
        ========================= */}
        <div className="tools-results-header">

          <div>
            <span>Explore our collection</span>
            <h2>AI Tools</h2>
          </div>

          <p>
            {filteredTools.length}{" "}
            {filteredTools.length === 1 ? "tool" : "tools"} found
          </p>

        </div>

        {/* =========================
            TOOL CARDS
        ========================= */}
        <div className="tools-grid">

          {filteredTools.map((tool) => (

            <div
              className="directory-tool-card"
              key={tool.name}
            >

              <div className="directory-tool-top">

                <div className="directory-tool-logo">
                  {tool.icon}
                </div>

                <div className="tool-rating">
                  <span>★</span>
                  {tool.rating}
                </div>

              </div>

              <span className="directory-tool-category">
                {tool.category}
              </span>

              <h3>{tool.name}</h3>

              <p>{tool.description}</p>

              {/* =========================
                  WORKING VISIT BUTTON
              ========================= */}
              <button
                type="button"
                className="tool-visit-btn"
                onClick={() => visitTool(tool.url)}
              >
                Visit Tool →
              </button>

            </div>

          ))}

        </div>

        {/* =========================
            EMPTY STATE
        ========================= */}
        {filteredTools.length === 0 && (

          <div className="empty-tools">

            <div>✦</div>

            <h3>No tools found</h3>

            <p>
              Try searching for another AI tool or choose a
              different category.
            </p>

          </div>

        )}

      </section>

    </main>
  );
}

export default Tools;