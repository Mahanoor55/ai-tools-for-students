import { Link, useParams } from "react-router-dom";

const learningContent = {
  "what-is-ai": {
    category: "AI Basics",
    title: "What is Artificial Intelligence?",
    intro:
      "Artificial Intelligence (AI) is technology that enables computers and software to perform tasks that normally require human intelligence.",
    sections: [
      {
        title: "What does AI do?",
        text:
          "AI can understand information, recognize patterns, generate content, answer questions, make predictions and help people complete different tasks."
      },
      {
        title: "AI in everyday life",
        text:
          "You may already use AI every day. Examples include search engines, recommendation systems, voice assistants, translation tools, navigation apps and AI chatbots."
      },
      {
        title: "AI for students",
        text:
          "Students can use AI to understand difficult concepts, brainstorm ideas, summarize information, practice questions, improve writing and organize study plans."
      },
      {
        title: "Important tip",
        text:
          "AI can make mistakes. Always review important information and use reliable sources when working on academic or professional tasks."
      }
    ]
  },

  "generative-ai": {
    category: "AI Basics",
    title: "What is Generative AI?",
    intro:
      "Generative AI is a type of artificial intelligence that can create new content such as text, images, audio, presentations and code.",
    sections: [
      {
        title: "How does Generative AI work?",
        text:
          "Generative AI models learn patterns from large amounts of data and use those patterns to generate new responses based on the instructions a user provides."
      },
      {
        title: "Examples",
        text:
          "AI chatbots, image generators, writing assistants, coding assistants and presentation tools are common examples of Generative AI."
      },
      {
        title: "Useful for students",
        text:
          "Students can use Generative AI for brainstorming, explanations, study notes, practice questions, presentations and learning difficult topics."
      },
      {
        title: "Use AI responsibly",
        text:
          "Use AI as a learning assistant rather than simply copying its answers. Check facts, understand the result and follow your institution's academic policies."
      }
    ]
  },

  "machine-learning": {
    category: "AI Basics",
    title: "What is Machine Learning?",
    intro:
      "Machine Learning is a branch of AI where computers learn patterns from data and use those patterns to make predictions or decisions.",
    sections: [
      {
        title: "Simple example",
        text:
          "A machine learning system can study examples of emails that were previously marked as spam and learn patterns that help identify new spam messages."
      },
      {
        title: "Where is it used?",
        text:
          "Machine learning is used in recommendations, fraud detection, search engines, image recognition, language applications and many other technologies."
      },
      {
        title: "Why is data important?",
        text:
          "Machine learning systems depend heavily on data. Better-quality and more relevant data can help a model learn useful patterns."
      },
      {
        title: "For beginners",
        text:
          "You do not need to become an expert immediately. Start by understanding data, patterns, models and basic machine learning concepts."
      }
    ]
  },

  "chatbots": {
    category: "AI Tools",
    title: "AI Chatbots",
    intro:
      "AI chatbots allow users to communicate with artificial intelligence using natural language.",
    sections: [
      {
        title: "What can chatbots do?",
        text:
          "Chatbots can answer questions, explain concepts, brainstorm ideas, summarize information, help with writing and assist with many everyday tasks."
      },
      {
        title: "Using chatbots for learning",
        text:
          "Students can ask a chatbot to explain a difficult topic at different levels, create practice questions or help organize study material."
      },
      {
        title: "Write clear instructions",
        text:
          "Give the AI enough context. Explain your goal, audience, format and any important requirements to get a more useful response."
      },
      {
        title: "Check the answer",
        text:
          "AI-generated answers can contain errors. Verify important facts using reliable sources."
      }
    ]
  },

  "research-tools": {
    category: "AI Tools",
    title: "AI Research Tools",
    intro:
      "AI research tools can help users discover, summarize and organize information more efficiently.",
    sections: [
      {
        title: "Finding information",
        text:
          "Research-focused AI tools can help users search for relevant information and identify useful sources."
      },
      {
        title: "Summarizing research",
        text:
          "AI can help summarize long documents and highlight important ideas, making initial research easier to understand."
      },
      {
        title: "Verify sources",
        text:
          "Always check the original source before relying on an AI-generated summary or citation."
      },
      {
        title: "Student use",
        text:
          "Students can use research tools to explore topics, create research outlines and understand complex material."
      }
    ]
  },

  "writing-tools": {
    category: "AI Tools",
    title: "AI Writing Tools",
    intro:
      "AI writing tools can help with brainstorming, drafting, editing, summarizing and improving written communication.",
    sections: [
      {
        title: "Brainstorming",
        text:
          "AI can help generate ideas, headlines, outlines and different approaches to a writing task."
      },
      {
        title: "Editing",
        text:
          "You can use AI to identify grammar problems, improve clarity and adjust the tone of your writing."
      },
      {
        title: "Summarizing",
        text:
          "AI can turn long text into shorter summaries that are easier to review and understand."
      },
      {
        title: "Keep your own voice",
        text:
          "Use AI as an assistant and review the final result so the writing remains accurate and reflects your own ideas."
      }
    ]
  },

  "prompt-basics": {
    category: "Prompting",
    title: "Prompt Basics",
    intro:
      "A prompt is the instruction or question you give to an AI system. Better prompts usually produce more useful results.",
    sections: [
      {
        title: "Start with a clear goal",
        text:
          "Tell the AI exactly what you want it to accomplish instead of using a very general instruction."
      },
      {
        title: "Add context",
        text:
          "Provide relevant background information so the AI understands your situation and can produce a more appropriate response."
      },
      {
        title: "Specify the format",
        text:
          "Tell the AI whether you want a table, bullet points, short explanation, detailed guide, email or another format."
      },
      {
        title: "Improve your prompt",
        text:
          "If the first response is not useful, refine your instruction and provide additional details instead of starting from scratch."
      }
    ]
  },

  "better-questions": {
    category: "Prompting",
    title: "How to Ask Better AI Questions",
    intro:
      "Clear questions help AI understand what you need and can significantly improve the quality of the response.",
    sections: [
      {
        title: "Be specific",
        text:
          "Instead of asking 'Explain marketing', ask 'Explain digital marketing to a beginner with five practical examples.'"
      },
      {
        title: "Mention your level",
        text:
          "Tell the AI whether you are a beginner, intermediate learner or advanced user."
      },
      {
        title: "Give constraints",
        text:
          "You can specify word count, tone, language, format, audience or other requirements."
      },
      {
        title: "Ask follow-up questions",
        text:
          "You can continue the conversation and ask the AI to simplify, expand or improve the previous answer."
      }
    ]
  },

  "ai-instructions": {
    category: "Prompting",
    title: "Giving Better AI Instructions",
    intro:
      "Good AI instructions explain the task, context and expected result clearly.",
    sections: [
      {
        title: "Define the role",
        text:
          "You can tell the AI what perspective or role it should use, such as teacher, writing assistant or coding tutor."
      },
      {
        title: "Explain the task",
        text:
          "Clearly describe what you want the AI to produce or help you accomplish."
      },
      {
        title: "Provide examples",
        text:
          "Examples can help the AI understand the style, structure or type of response you expect."
      },
      {
        title: "Review the output",
        text:
          "Always read the generated result and make corrections where necessary."
      }
    ]
  },

  "assignments": {
    category: "Practical AI",
    title: "Using AI for Assignments",
    intro:
      "AI can support students during assignments by helping them understand concepts, brainstorm ideas and improve their work.",
    sections: [
      {
        title: "Understand the topic",
        text:
          "Ask AI to explain difficult concepts in simple language before beginning your assignment."
      },
      {
        title: "Create an outline",
        text:
          "AI can help organize ideas into a logical structure before you start writing."
      },
      {
        title: "Review your work",
        text:
          "Use AI to identify unclear sentences, grammar issues or areas that may need more explanation."
      },
      {
        title: "Learn, don't copy",
        text:
          "Use AI to understand and improve your work rather than submitting generated content without reviewing it."
      }
    ]
  },

  "research": {
    category: "Practical AI",
    title: "Using AI for Research",
    intro:
      "AI can make the early stages of research easier by helping you explore topics and organize information.",
    sections: [
      {
        title: "Explore a topic",
        text:
          "Use AI to get an initial overview and identify important concepts related to your research topic."
      },
      {
        title: "Build research questions",
        text:
          "AI can help you turn a broad topic into focused and useful research questions."
      },
      {
        title: "Organize information",
        text:
          "You can use AI to categorize notes, summarize documents and create research outlines."
      },
      {
        title: "Verify everything important",
        text:
          "Check important facts, statistics and references against reliable original sources."
      }
    ]
  },

  "projects": {
    category: "Practical AI",
    title: "Using AI for Projects",
    intro:
      "AI can support students and beginners throughout different stages of a project.",
    sections: [
      {
        title: "Plan your project",
        text:
          "Use AI to brainstorm project ideas, define objectives and create a basic roadmap."
      },
      {
        title: "Build step by step",
        text:
          "Break a large project into smaller tasks and use AI as an assistant while completing each task."
      },
      {
        title: "Solve problems",
        text:
          "AI can help explain errors, suggest approaches and provide alternative solutions."
      },
      {
        title: "Present your work",
        text:
          "AI can help organize presentation ideas, improve explanations and prepare practice questions."
      }
    ]
  }
};

function LearningDetail() {
  const { topic } = useParams();

  const content = learningContent[topic];

  if (!content) {
    return (
      <main className="learning-detail-page">
        <div className="learning-not-found">
          <span className="hero-badge">Learning Resource</span>

          <h1>Topic Not Found</h1>

          <p>
            Sorry, this learning topic could not be found.
          </p>

          <Link to="/resources" className="primary-btn">
            ← Back to Resources
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="learning-detail-page">

      <section className="learning-detail-hero">

        <div className="learning-detail-content">

          <Link
            to="/resources"
            className="learning-back-link"
          >
            ← Back to Resources
          </Link>

          <span className="hero-badge">
            {content.category}
          </span>

          <h1>{content.title}</h1>

          <p className="learning-detail-intro">
            {content.intro}
          </p>

        </div>

      </section>


      <section className="learning-content-section">

        <div className="learning-content-container">

          {content.sections.map((section, index) => (
            <article
              className="learning-content-card"
              key={section.title}
            >

              <div className="learning-content-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div>
                <h2>{section.title}</h2>

                <p>{section.text}</p>
              </div>

            </article>
          ))}


          <div className="learning-bottom-cta">

            <div>
              <span>Keep learning</span>

              <h2>
                Explore more AI learning resources
              </h2>

              <p>
                Continue exploring practical guides designed
                for students and beginners.
              </p>
            </div>

            <Link
              to="/resources"
              className="primary-btn"
            >
              Explore Resources →
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default LearningDetail;