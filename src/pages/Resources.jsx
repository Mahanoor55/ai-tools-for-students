import { Link } from "react-router-dom";

function Resources() {
  const resources = [
    {
      icon: "✨",
      label: "Beginner",
      title: "AI Basics",
      description:
        "Understand what AI is, how it works and how beginners can start using AI tools effectively.",
      slug: "ai-basics",
      button: "Explore Guide →",
    },
    {
      icon: "📚",
      label: "Students",
      title: "AI for Students",
      description:
        "Discover practical ways to use AI for studying, research, notes, assignments and learning.",
      slug: "ai-for-students",
      button: "Explore Guide →",
    },
    {
      icon: "💡",
      label: "Productivity",
      title: "AI Productivity",
      description:
        "Learn how AI can help you organize tasks, save time and improve your everyday workflow.",
      slug: "ai-productivity",
      button: "Explore Guide →",
    },
    {
      icon: "💻",
      label: "Developers",
      title: "AI & Coding",
      description:
        "Learn how beginners can use AI assistants for coding, debugging and understanding programming concepts.",
      slug: "ai-coding",
      button: "Explore Guide →",
    },
    {
      icon: "✍️",
      label: "Writing",
      title: "AI for Writing",
      description:
        "Improve your writing, brainstorming, summarizing and content creation with AI.",
      slug: "ai-writing",
      button: "Explore Guide →",
    },
    {
      icon: "🎨",
      label: "Creative",
      title: "AI Design",
      description:
        "Explore beginner-friendly AI tools for graphics, presentations, images and creative projects.",
      slug: "ai-design",
      button: "Explore Guide →",
    },
  ];

  const learningSteps = [
    {
      number: "01",
      label: "START HERE",
      title: "Understand AI Basics",
      description:
        "Learn what Artificial Intelligence is, how modern AI works and where it is used in everyday life.",
      topics: ["What is AI?", "Generative AI", "Machine Learning"],
      slug: "ai-basics",
    },
    {
      number: "02",
      label: "EXPLORE",
      title: "Explore AI Tools",
      description:
        "Discover useful AI tools for studying, writing, research, productivity, coding and creative work.",
      topics: ["Chatbots", "Research Tools", "Writing Tools"],
      slug: "ai-for-students",
    },
    {
      number: "03",
      label: "PRACTICE",
      title: "Learn Prompting",
      description:
        "Learn how to write clear prompts and communicate with AI to get more useful and accurate results.",
      topics: ["Prompt Basics", "Better Questions", "AI Instructions"],
      slug: "ai-productivity",
    },
    {
      number: "04",
      label: "APPLY",
      title: "Use AI for Real Tasks",
      description:
        "Apply what you learn to real projects such as assignments, presentations, research and coding.",
      topics: ["Assignments", "Research", "Projects"],
      slug: "ai-coding",
    },
  ];

  return (
    <main className="resources-page">

      {/* ================================
          HERO
      ================================= */}

      <section className="resources-hero">
        <div className="resources-hero-content">

          <span className="hero-badge">
            Learning Resources
          </span>

          <h1>
            Learn AI
            <span> the Simple Way</span>
          </h1>

          <p>
            Helpful guides, learning paths and practical resources
            to help students and beginners understand and use AI.
          </p>

          <div className="resources-hero-actions">
            <a href="#resource-guides" className="primary-btn">
              Start Learning
            </a>

            <a href="#learning-path" className="secondary-btn">
              View Learning Path
            </a>
          </div>

        </div>
      </section>


      {/* ================================
          RESOURCE GUIDES
      ================================= */}

      <section
        className="resources-section"
        id="resource-guides"
      >

        <div className="section-heading">

          <span>
            Explore Resources
          </span>

          <h2>
            Start learning with confidence
          </h2>

          <p>
            Choose a resource based on what you want to learn
            and open the complete guide.
          </p>

        </div>


        <div className="resources-grid">

          {resources.map((resource) => (
            <article
              className="resource-card"
              key={resource.slug}
            >

              <div className="resource-icon">
                {resource.icon}
              </div>

              <span className="resource-label">
                {resource.label}
              </span>

              <h3>
                {resource.title}
              </h3>

              <p>
                {resource.description}
              </p>

              <Link
                to={`/resources/${resource.slug}`}
                className="resource-explore-btn"
              >
                <span>{resource.button}</span>
                <span className="btn-arrow">→</span>
              </Link>

            </article>
          ))}

        </div>

      </section>


      {/* ================================
          LEARNING PATH
      ================================= */}

      <section
        className="learning-path-section"
        id="learning-path"
      >

        <div className="section-heading">

          <span>
            Practical Learning Path
          </span>

          <h2>
            Learn AI step by step
          </h2>

          <p>
            Follow a simple roadmap designed for students and
            beginners who want to understand AI and use it confidently.
          </p>

        </div>


        <div className="learning-path">

          {learningSteps.map((step) => (
            <article
              className="learning-step"
              key={step.number}
            >

              <div className="step-number">
                {step.number}
              </div>

              <div className="learning-step-content">

                <span className="step-label">
                  {step.label}
                </span>

                <h3>
                  {step.title}
                </h3>

                <p>
                  {step.description}
                </p>


                {/* TOPICS */}

                <div className="step-topics">

                  {step.topics.map((topic) => (
                    <span key={topic}>
                      {topic}
                    </span>
                  ))}

                </div>


                {/* OPEN GUIDE BUTTON */}

                <Link
                  to={`/resources/${step.slug}`}
                  className="learning-open-btn"
                >
                  Open Guide
                  <span>→</span>
                </Link>

              </div>

            </article>
          ))}

        </div>

      </section>


      {/* ================================
          WHY LEARN AI
      ================================= */}

      <section className="resources-benefits">

        <div className="section-heading">

          <span>
            Why Learn AI?
          </span>

          <h2>
            Turn AI knowledge into real skills
          </h2>

          <p>
            Learning AI is not only about using chatbots.
            It is about learning how to think, research, create
            and solve problems more effectively.
          </p>

        </div>


        <div className="benefits-grid">

          <div className="benefit-card">
            <div className="benefit-icon">
              🎓
            </div>

            <h3>
              Study Smarter
            </h3>

            <p>
              Use AI to understand difficult concepts,
              create study notes and improve your learning process.
            </p>
          </div>


          <div className="benefit-card">
            <div className="benefit-icon">
              ⚡
            </div>

            <h3>
              Save Time
            </h3>

            <p>
              Automate repetitive tasks and organize your
              everyday work more efficiently.
            </p>
          </div>


          <div className="benefit-card">
            <div className="benefit-icon">
              🧠
            </div>

            <h3>
              Build AI Skills
            </h3>

            <p>
              Learn prompting, AI tools and practical workflows
              that can help you in your studies and career.
            </p>
          </div>


          <div className="benefit-card">
            <div className="benefit-icon">
              🚀
            </div>

            <h3>
              Create Projects
            </h3>

            <p>
              Turn your knowledge into presentations, websites,
              assignments, research and creative projects.
            </p>
          </div>

        </div>

      </section>


      {/* ================================
          CTA
      ================================= */}

      <section className="resources-cta">

        <div>

          <span>
            Ready to explore?
          </span>

          <h2>
            Find an AI tool for your next task.
          </h2>

          <p>
            Explore our directory and discover useful AI tools
            for learning, productivity, coding and creativity.
          </p>

        </div>

        <Link
          to="/tools"
          className="primary-btn"
        >
          Explore AI Tools →
        </Link>

      </section>

    </main>
  );
}

export default Resources;