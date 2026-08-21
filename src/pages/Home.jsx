import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        {/* Background crystal shapes */}
        <div className="crystal crystal-one"></div>
        <div className="crystal crystal-two"></div>
        <div className="crystal crystal-three"></div>

        <div className="hero-content">
          <span className="hero-badge">✦ AI Tools Directory</span>

          <h1>
            AI Tools for
            <span> Students & Beginners</span>
          </h1>

          <p>
            Discover useful AI tools for learning, productivity, writing,
            design, coding and more — all in one simple place.
          </p>

          <div className="hero-buttons">
            <Link to="/tools" className="primary-btn">
              Explore AI Tools
            </Link>

            <Link to="/resources" className="secondary-btn">
              Browse Resources
            </Link>
          </div>
        </div>

        {/* Crystal AI Card */}
        <div className="hero-card">
          <div className="crystal-orb">
            <span>✦</span>
          </div>

          <div className="card-icon">✦</div>

          <h3>Find the right AI tool</h3>

          <p>
            Explore helpful AI tools selected for students, beginners and
            everyday productivity.
          </p>

          <div className="mini-tags">
            <span>Study</span>
            <span>Writing</span>
            <span>Design</span>
            <span>Coding</span>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-heading">
          <span>Explore by category</span>
          <h2>Tools for every task</h2>
          <p>Find AI tools based on what you want to accomplish.</p>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <div className="category-icon">✍️</div>
            <h3>Writing</h3>
            <p>Write, rewrite, summarize and improve your content.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">📚</div>
            <h3>Study & Research</h3>
            <p>Learn faster and organize your research with AI.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🎨</div>
            <h3>Design</h3>
            <p>Create graphics, presentations and visual content.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">💻</div>
            <h3>Coding</h3>
            <p>Get help with programming, debugging and development.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">📊</div>
            <h3>Productivity</h3>
            <p>Save time and organize your everyday work.</p>
          </div>
        </div>
      </section>

      {/* Featured Tools Section */}
      <section className="featured-section">
        <div className="section-heading">
          <span>Popular choices</span>
          <h2>Featured AI Tools</h2>
          <p>Start with some of the most useful AI tools for beginners.</p>
        </div>

        <div className="tools-preview">
          <div className="tool-card">
            <div className="tool-top">
              <div className="tool-logo">C</div>
              <span className="tool-label">AI Assistant</span>
            </div>

            <h3>ChatGPT</h3>

            <p>
              Useful for learning, writing, brainstorming, coding and
              everyday questions.
            </p>

            <Link to="/tools">View tool →</Link>
          </div>

          <div className="tool-card">
            <div className="tool-top">
              <div className="tool-logo">G</div>
              <span className="tool-label">AI Assistant</span>
            </div>

            <h3>Gemini</h3>

            <p>
              Explore AI-powered assistance for research, writing and
              productivity.
            </p>

            <Link to="/tools">View tool →</Link>
          </div>

          <div className="tool-card">
            <div className="tool-top">
              <div className="tool-logo">C</div>
              <span className="tool-label">Design</span>
            </div>

            <h3>Canva</h3>

            <p>
              Create presentations, graphics and social media designs
              with easy-to-use tools.
            </p>

            <Link to="/tools">View tool →</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div>
          <span>Ready to explore?</span>

          <h2>Find an AI tool that works for you.</h2>

          <p>
            Explore our collection and discover tools that can make
            learning and working easier.
          </p>
        </div>

        <Link to="/tools" className="primary-btn">
          Explore All Tools
        </Link>
      </section>
    </main>
  );
}

export default Home;