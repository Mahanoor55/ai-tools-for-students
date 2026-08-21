import { Link, useParams } from "react-router-dom";

const resources = {
  "ai-basics": {
    icon: "✨",
    category: "Beginner",
    title: "AI Basics",
    intro:
      "Start your AI journey with the fundamentals. Learn what Artificial Intelligence is, how modern AI works, and how beginners can use AI tools effectively.",

    lessons: [
      "What is Artificial Intelligence and how is it used in everyday life?",
      "Understand the difference between AI, Machine Learning and Generative AI.",
      "Learn how AI assistants understand questions and generate responses.",
      "Discover common AI tools and what each type of tool can help you do.",
      "Learn the basic rules for using AI responsibly and effectively.",
    ],

    tips: [
      "Start with simple questions when using an AI tool.",
      "Always check important information instead of blindly trusting AI.",
      "Practice with real tasks such as studying, writing and research.",
    ],
  },

  "ai-for-students": {
    icon: "📚",
    category: "Students",
    title: "AI for Students",
    intro:
      "Learn practical ways students can use AI for studying, research, notes, assignments, presentations and everyday learning.",

    lessons: [
      "Use AI to understand difficult topics in simple language.",
      "Create study notes, summaries and revision material.",
      "Use AI to brainstorm ideas for assignments and presentations.",
      "Learn how AI can support research and information discovery.",
      "Use AI as a learning assistant without replacing your own thinking.",
    ],

    tips: [
      "Ask AI to explain a topic at your current learning level.",
      "Use follow-up questions when the first answer is unclear.",
      "Always review and understand your work before submitting it.",
    ],
  },

  "ai-productivity": {
    icon: "💡",
    category: "Productivity",
    title: "AI Productivity",
    intro:
      "Discover how AI can help you organize tasks, save time, plan your day and improve your everyday workflow.",

    lessons: [
      "Use AI to create simple daily and weekly plans.",
      "Turn large tasks into smaller and easier steps.",
      "Use AI to summarize long information quickly.",
      "Create emails, lists, ideas and drafts with AI assistance.",
      "Learn how to combine AI with your normal productivity tools.",
    ],

    tips: [
      "Give AI clear instructions and useful context.",
      "Use AI for repetitive tasks that normally take extra time.",
      "Keep human judgment involved in important decisions.",
    ],
  },

  "ai-coding": {
    icon: "💻",
    category: "Developers",
    title: "AI & Coding",
    intro:
      "Learn how beginners can use AI coding assistants to understand programming concepts, write code, debug errors and build projects.",

    lessons: [
      "Ask AI to explain programming concepts in beginner-friendly language.",
      "Generate small code examples and understand how they work.",
      "Use AI to identify and explain coding errors.",
      "Improve existing code with AI suggestions.",
      "Use AI as a coding assistant while still learning the fundamentals.",
    ],

    tips: [
      "Never copy code without understanding what it does.",
      "Ask AI to explain errors instead of only asking for a fix.",
      "Build small projects to practice what you learn.",
    ],
  },

  "ai-writing": {
    icon: "✍️",
    category: "Writing",
    title: "AI for Writing",
    intro:
      "Improve your writing process with AI. Learn how to brainstorm, outline, summarize, rewrite and create better content.",

    lessons: [
      "Generate ideas and topics when you do not know where to start.",
      "Create structured outlines for articles, assignments and reports.",
      "Improve grammar, clarity and readability.",
      "Summarize long text into useful key points.",
      "Learn how to create better writing prompts.",
    ],

    tips: [
      "Tell AI the audience, tone and purpose of your writing.",
      "Use AI to improve your draft instead of depending on it completely.",
      "Always review AI-generated content before publishing or submitting it.",
    ],
  },

  "ai-design": {
    icon: "🎨",
    category: "Creative",
    title: "AI Design",
    intro:
      "Explore beginner-friendly AI tools for graphics, presentations, images, social media content and creative projects.",

    lessons: [
      "Understand how AI can support creative design workflows.",
      "Generate ideas for graphics, presentations and social content.",
      "Learn the basics of writing prompts for image generation.",
      "Use AI to create first drafts and creative concepts.",
      "Combine AI-generated ideas with your own creativity and design skills.",
    ],

    tips: [
      "Give detailed descriptions when creating AI-generated visuals.",
      "Use references, style descriptions and clear objectives.",
      "Always review AI-generated designs before using them professionally.",
    ],
  },
};

function ResourceDetail() {
  const { slug } = useParams();

  const resource = resources[slug];

  if (!resource) {
    return (
      <main className="resources-page">
        <section className="resource-not-found">

          <div className="resource-not-found-icon">
            🔎
          </div>

          <span className="hero-badge">
            Resource
          </span>

          <h1>
            Resource not found
          </h1>

          <p>
            Sorry, we couldn't find the learning resource you're
            looking for. Please return to the resources page and
            choose another guide.
          </p>

          <Link
            to="/resources"
            className="primary-btn resource-not-found-btn"
          >
            ← Back to Resources
          </Link>

        </section>
      </main>
    );
  }

  return (
    <main className="resources-page">

      {/* HERO */}

      <section className="resource-detail-page">

        <div className="resource-detail-container">

          <Link
            to="/resources"
            className="resource-back-link"
          >
            ← Back to Resources
          </Link>

          <div className="resource-detail">

            <div className="resource-detail-icon">
              {resource.icon}
            </div>

            <span className="resource-label">
              {resource.category}
            </span>

            <h1>
              {resource.title}
            </h1>

            <p className="resource-detail-intro">
              {resource.intro}
            </p>


            {/* WHAT YOU WILL LEARN */}

            <div className="detail-section-heading">
              <span>
                Learning Guide
              </span>

              <h2>
                What you'll learn
              </h2>

              <p>
                Follow these practical lessons to build your
                understanding step by step.
              </p>
            </div>


            <div className="resource-lessons">

              {resource.lessons.map((lesson, index) => (
                <div
                  className="resource-lesson"
                  key={index}
                >

                  <div className="lesson-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="lesson-content">
                    <p>
                      {lesson}
                    </p>
                  </div>

                </div>
              ))}

            </div>


            {/* PRACTICAL TIPS */}

            <div className="detail-section-heading tips-heading">
              <span>
                Practical Tips
              </span>

              <h2>
                Use AI more effectively
              </h2>

              <p>
                Keep these simple tips in mind while learning and
                using AI tools.
              </p>
            </div>


            <div className="resource-tips">

              {resource.tips.map((tip, index) => (
                <div
                  className="resource-tip"
                  key={index}
                >

                  <span>
                    ✓
                  </span>

                  <p>
                    {tip}
                  </p>

                </div>
              ))}

            </div>


            {/* ACTION */}

            <div className="resource-detail-actions">

              <Link
                to="/resources"
                className="secondary-btn"
              >
                ← All Resources
              </Link>

              <Link
                to="/tools"
                className="primary-btn"
              >
                Explore AI Tools →
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default ResourceDetail;