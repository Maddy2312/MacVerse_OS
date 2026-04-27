import React from "react";
import MacWindow from "./MacWindow";
import Terminal from "react-console-emulator";
import "./cli.scss";

const Cli = ({ windowName, setWindowsState }) => {
  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState}>
      <div className="cli-window">
        <Terminal
          commands={{
            about: {
              description: "Show a short bio.",
              usage: "about",
              fn: () =>
                "Hi! I'm Madhav, a web developer building interactive UIs with React. Type 'help' to see what I can do.",
            },
            projects: {
              description: "List a few featured projects.",
              usage: "projects",
              fn: () => [
                "Featured projects:",
                "  - Portfolio site (this site)",
                "  - Terminal UI demo",
                "  - React dashboard",
              ],
            },
            skills: {
              description: "List key skills.",
              usage: "skills",
              fn: () => [
                "Key skills:",
                "  - React / JavaScript",
                "  - HTML & CSS / SCSS",
                "  - UI design & animations",
              ],
            },
            contact: {
              description: "Show contact info.",
              usage: "contact",
              fn: () => [
                "Contact:",
                "  Email: hello@example.com",
                "  GitHub: https://github.com/madhavsharma",
              ],
            },
            echo: {
              description: "Echo a passed string.",
              usage: "echo <string>",
              fn: (...args) => args.join(" "),
            },
          }}
          welcomeMessage={[
            "Welcome to my portfolio CLI!",
            "Available commands:",
            "  help      - List available commands",
            "  about     - About me / this portfolio",
            "  projects  - List featured projects",
            "  skills    - List key skills",
            "  contact   - Show contact info",
            "  echo      - Echo a passed string",
            "  clear     - Clear the terminal (built-in)",
            "", // blank line before prompt
            "(Type 'help' anytime for this list again.)",
          ]}
          promptLabel={"Madhavsharma:~$"}
        />
      </div>
    </MacWindow>
  );
};

export default Cli;
