import Editor from "@monaco-editor/react";
import { IoMdArrowUp } from "react-icons/io";
import { FaCode } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa";
import { TbAnalyze } from "react-icons/tb";
import { useEffect, useState } from "react";
import { FaLessThanEqual } from "react-icons/fa6";
import { PiFlowerLotusThin } from "react-icons/pi";
import { RiMessageAi3Line } from "react-icons/ri";
import { TbWashDryclean } from "react-icons/tb";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { MdClear } from "react-icons/md";

//

// import reactSyntaxHighlighter from "react-syntax-highlighter";
import "./App.css";
const chat = [];
const Languages = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C",
  "C++",
  "C#",
  "Go",
  "Rust",
  "PHP",
  "Ruby",
  "Swift",
  "Kotlin",
  "Scala",
  "SQL",
  "HTML",
  "CSS",
  "React",
  "React Native",
  "Next.js",
  "Vue",
  "Angular",
  "Node.js",
  "Express.js",
  "Django",
  "Flask",
  "Spring Boot",
  "Laravel",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Firebase",
  "GraphQL",
  "Docker",
  "Kubernetes",
  "AWS",
  "Azure",
  "GCP",
  "R",
  "MATLAB",
  "Perl",
  "Shell",
  "Bash",
  "Assembly",
  "Lua",
  "Haskell",
  "Elixir",
  "F#",
  "Julia",
  "Dart",
  "Flutter",
  "SwiftUI",
];

const UI = () => {
  const [visibility, setVisibility] = useState("hidden");
  const [userPrompt, setUserPrompt] = useState("");
  const [draftLanguage, setDraftLanguage] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [responseText, setResponseText] = useState(
    "Please enter some code to audit. \n \n Don't paste your secrets here",
  );
  const [allclear, setAllClear] = useState(true);
  // const [isLoading, setIsLoading] = useState(false);
  const basicInstructions = `INSTRUCTIONS
1. Select language from the dropdown and press Enter.
2. Paste your code here to audit.
3. Do not paste your secrets (Api Keys, app passwords & security keys)`;
  const [code, setCode] = useState(basicInstructions);

  // Editor Value Handler
  const handleEditorChange = (value) => {
    setCode(value || "");
  };

  // Visibility manager for "action-button-holder"
  const toggleVisibility = (event) => {
    event?.stopPropagation();
    setVisibility((prev) => (prev === "hidden" ? "visible" : "hidden"));
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const actionButtonHolder = document.querySelector(
        ".action-button-holder",
      );
      const actionIcon = document.querySelector(".icon");
      const clickedInsideActionArea =
        actionButtonHolder?.contains(event.target) ||
        actionIcon?.contains(event.target);

      if (!clickedInsideActionArea) {
        setVisibility("hidden");
      }
    };

    document.body.addEventListener("click", handleOutsideClick);

    return () => {
      document.body.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  // Language Selection Handlers
  const handleLanguageChange = (e) => {
    setDraftLanguage(e.target.value);
  };

  const handleLanguageKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      // Monaco language IDs should be lowercase
      const formattedLang = draftLanguage.trim().toLowerCase();
      setSelectedLanguage(formattedLang);
      console.log(`User agreed on: ${formattedLang}`);
    }
  };
  const arrayBuilder = (prompt, response) => {
    if (response) {
      chat.push({ id: chat.length + 1, role: "assistant", content: response });
    }
    console.log("Chat Array:", chat);
  };

  const manageApiAlertClick = () => {
    if (allclear === true) {
      window.alert(
        "All Clear! No issues detected. \n \n Please enter some code to audit. \n \n Don't paste your secrets or sensitive information here",
      );
    } else {
      setResponseText("All issues resolved. Please continue to audit.");
      setCode(basicInstructions);
      setAllClear(true);

      window.alert(
        "Trouble Fixed! \n \n State resolved, please continue to audit.",
      );
    }
  };

  // const createChatExperience = (prompt) => {
  //   const chatWindow = document.querySelector(".response-display");
  //   const userMessage = document.createElement("div");
  //   userMessage.className = "user-message";
  //   userMessage.textContent = `${prompt}`;
  //   chatWindow.appendChild(userMessage);
  // };

  // Prompt Submit Handler
  const submitUserQuery = () => {
    if (!userPrompt.trim()) {
      return;
    } else {
      chat.push({
        id: chat.length + 1,
        role: "user",
        content: userPrompt,
      });
      handleOperationSubmit(chat);
      setUserPrompt("");
    }
  };

  // Storage Handler
  const updateStorage = () => {
    try {
      localStorage.setItem("chat", JSON.stringify(chat));
    } catch (error) {
      console.error("Failed storing chat data in local storage.", error);
    }
  };

  const handleClearChat = () => {
    if (
      !window.confirm(
        "Are you sure you want to clear the chat history? This action cannot be undone.",
      )
    ) {
      return;
    }

    chat.splice(0, chat.length);
    localStorage.removeItem("chat");
    setUserPrompt("");
    setResponseText(
      "Chat History Cleared \n \n Please enter some code to audit. \n \n Don't paste your secrets here",
    );
  };

  // Main Audit Form Submit Action
  const handleOperationSubmit = async (operationType) => {
    // createChatExperience(userPrompt, operationType);
    if (!code.trim()) {
      setUserPrompt("");
      return;
    }

    // setIsLoading(true);
    setResponseText("Analyzing code, please wait...");

    try {
      const API_URL = (
        import.meta.env.VITE_API_URL || "http://localhost:3000"
      ).replace(/\/+$/, "");
      const response = await fetch(`${API_URL}/api/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat: chat,
          code: code,
          language: selectedLanguage,
          operation: operationType,
          prompt: chat[chat.length - 1],
        }),
      });

      const result = await response.json();
      console.log(result.message);
      // console.log("Prompt:", userPrompt);
      // console.log("Server Response:", result.message);
      if (
        result.message.includes("You have pasted your APi key here") ||
        result.message.includes("pasted your secrets") ||
        result.message.includes("pasted your either API key or some secret") ||
        result.message.includes(
          "Please remove (clicking on the red button) it and try again.",
        ) ||
        result.message.includes(
          "Please remove your api key from the code and then try again.",
        ) ||
        result.message.includes(
          "Please remove your secrets or sensitive information from the code and then try again.",
        ) ||
        result.message.includes("pasted your api key") ||
        result.message.includes("pasted your API key") ||
        result.message.includes("Please remove the API key ") ||
        result.message.includes("Please remove the secret key ")
      ) {
        setResponseText(result.message);
        setAllClear(false);
      } else {
        arrayBuilder(userPrompt, result.message);
        setResponseText(result.message || "Response received successfully.");
        updateStorage();
      }
    } catch (error) {
      console.error("API Call Failed:", error);
      setResponseText("Failed to get response from server.");
    } finally {
      // setIsLoading(false);
    }
  };

  const handleBtnClick = (e) => {
    const label = e.currentTarget.getAttribute("label");
    // handleOperationSubmit(label);
    if (!code.trim()) {
      setUserPrompt("");
      alert("Please enter some code to audit.");
      return;
    } else if (label === "Analyze")
      setUserPrompt(
        `${label} my ${selectedLanguage} code for bugs and issues.`,
      );
    else if (label === "Shorten")
      setUserPrompt(
        `${label} my ${selectedLanguage} code while keeping its behavior.`,
      );
    else if (label === "Beautify")
      setUserPrompt(
        `${label} my ${selectedLanguage} code for better readability.`,
      );
    else if (label === "Feedback")
      setUserPrompt(
        `${label} on my ${selectedLanguage} code for improvement suggestions.`,
      );
  };

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="navbar-logo">
            <span>Audit</span>
            <FaCode className="navbar-logo-icon" />
          </div>
          <ul className="navbar-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <div className="editor-form">
          <div className="main-window">
            {/* Editor Window */}
            <div className="editor">
              <Editor
                className="code-editor"
                height="100%"
                width="100vw"
                language={selectedLanguage}
                theme="vs-dark"
                value={code}
                onChange={handleEditorChange}
                options={{
                  fontSize: 15,
                  fontFamily: "Fira Code, monospace",
                  lineHeight: 24,
                  padding: { top: 16, bottom: 16 },
                  cursorBlinking: "smooth",
                  minimap: { enabled: true },
                  scrollBeyondLastLine: true,
                  automaticLayout: true,
                }}
              />
            </div>

            {/* Chat & Diagnostic Panel */}
            <div className="chat-window">
              <div className="selector-list">
                <input
                  className="language-selector"
                  type="text"
                  list="languages-list"
                  placeholder="Select language and press Enter"
                  value={draftLanguage}
                  onChange={handleLanguageChange}
                  onKeyDown={handleLanguageKeyDown}
                />

                <datalist id="languages-list">
                  {Languages.map((language) => (
                    <option key={language} value={language} />
                  ))}
                </datalist>

                <button
                  type="button"
                  className={`Api-alert${allclear ? "" : " is-warning"}`}
                  aria-label={
                    allclear
                      ? "No API key or secret detected"
                      : "Secret detected. Click to reset the audit."
                  }
                  title={
                    allclear
                      ? "No API key or secret detected"
                      : "Secret detected. Click to reset the audit."
                  }
                  onClick={manageApiAlertClick}
                ></button>

                <button
                  type="button"
                  onClick={handleClearChat}
                  label="Clear"
                  className="del-chat clear-btn action-btn"
                  data-tooltip="Delete Chat"
                  aria-label="Delete Chat"
                >
                  <MdClear style={{ zoom: 1.5 }} />
                </button>

                <div className="language-display">
                  {selectedLanguage.toUpperCase()}
                </div>
              </div>

              <div
                className={`response-display${allclear ? "" : " is-warning"}`}
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {responseText}
                </ReactMarkdown>{" "}
              </div>
              <div
                className={`base-section ${allclear ? "base-section-is-visible" : "base-section-is-hidden"}`}
              >
                <div className="action-btns-container">
                  <div className="icon" onClick={toggleVisibility}>
                    <FaPlus
                      style={{
                        zoom: 1,
                      }}
                    />
                  </div>
                  <div className="action-button-holder" style={{ visibility }}>
                    <button
                      type="button"
                      onClick={handleBtnClick}
                      className="submit-btn action-btn"
                      data-tooltip="Analyze code for bugs and issues"
                      aria-label="Analyze code"
                      label="Analyze"
                    >
                      <TbAnalyze />
                    </button>

                    <button
                      type="button"
                      onClick={handleBtnClick}
                      label="Shorten"
                      className="shorten-btn action-btn"
                      data-tooltip="Shorten code while keeping its behavior"
                      aria-label="Shorten code"
                    >
                      <FaLessThanEqual />
                    </button>

                    <button
                      type="button"
                      onClick={handleBtnClick}
                      label="Beautify"
                      className="beautify-btn action-btn"
                      data-tooltip="Format code for better readability"
                      aria-label="Beautify code"
                    >
                      <PiFlowerLotusThin />
                    </button>

                    <button
                      type="button"
                      onClick={handleBtnClick}
                      label="Feedback"
                      className="feedback-btn action-btn"
                      data-tooltip="Get feedback & improvement suggestions"
                      aria-label="Get feedback"
                    >
                      <RiMessageAi3Line
                        style={{
                          rotate: "180deg",
                        }}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCode("");
                      }}
                      label="Clear"
                      className=" clear-btn action-btn"
                      data-tooltip="Clear code from the editor"
                      aria-label="Clear Code"
                    >
                      <TbWashDryclean />
                    </button>
                  </div>
                </div>
                <div className={`prompt-window${allclear ? "" : " is-hidden"}`}>
                  <input
                    type="text"
                    className="prompt-reciever"
                    placeholder="Describe Your Query Here..."
                    value={userPrompt}
                    onChange={(e) => setUserPrompt(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        submitUserQuery();
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="submit-prompt-btn"
                    onClick={submitUserQuery}
                    aria-label="Submit prompt"
                  >
                    <IoMdArrowUp />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>Audit</span>
              <FaCode className="footer-logo-icon" />
            </div>
            <p>
              AI-powered code review for cleaner, faster, and more reliable
              software delivery.
            </p>
          </div>

          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Resources</h4>
            <ul>
              <li>
                <a href="#docs">Docs</a>
              </li>
              <li>
                <a href="#blog">Blog</a>
              </li>
              <li>
                <a href="#support">Support</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Connect</h4>
            <ul>
              <li>
                <a href="#linkedin">LinkedIn</a>
              </li>
              <li>
                <a href="#twitter">Twitter</a>
              </li>
              <li>
                <a href="#github">GitHub</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Audit. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default UI;
