"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { stack } from "@/data/about";
import { products } from "@/data/products";
import { projects, site } from "@/data/site";

const email = site.links.email.replace("mailto:", "");
const SUGGESTIONS = ["help", "ls", "whoami", "open tabdepot"];

const others = projects.filter((p) => !products.some((product) => product.slug === p.slug));

type Entry = { command: string; output: string };

function run(line: string): string {
  const [command, ...args] = line.split(/\s+/);
  const target = args.join("-").toLowerCase();

  switch (command.toLowerCase()) {
    case "help":
      return [
        "whoami         who you're talking to",
        "ls             list products and projects",
        "open <name>    open one of them",
        "skills         what I work with",
        "resume         open my résumé",
        "email          how to reach me",
        "play           a small game",
        "clear          clean up",
      ].join("\n");
    case "whoami":
      return `${site.fullName}, software developer in ${site.location}.\nProject Engineer at Wipro. Writes Go after hours.`;
    case "ls":
      return [
        "products",
        ...products.map((p) => `  ${p.slug.padEnd(20)}${p.status}`),
        "projects",
        ...others.map((p) => `  ${p.slug.padEnd(20)}${p.lang}`),
      ].join("\n");
    case "open": {
      if (!target) return "open what? Try: open tabdepot";
      const project = [...products, ...others].find((p) => p.slug.startsWith(target));
      if (!project) return `open: ${target}: no such thing. ls lists them.`;
      if (!project.links.length) return `${project.title} isn't public yet. ${project.status}.`;
      window.open(project.links[0].href, "_blank", "noopener");
      return `Opening ${project.links[0].href}`;
    }
    case "skills":
      return stack
        .slice(0, 4)
        .map((g) => `${g.group.padEnd(15)}${g.items.join(", ")}`)
        .join("\n");
    case "resume":
      window.open(site.links.resume, "_blank", "noopener");
      return "Opening résumé";
    case "email":
      return email;
    case "play":
      return "Mind the bugs.";
    case "sudo":
      return "Permission denied. Ask nicely: " + email;
    default:
      return `${command}: command not found. Try help.`;
  }
}

/** A small prompt that really works. */
export function Shell() {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const [recall, setRecall] = useState(0); // how many commands back the up arrow has gone
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [entries]);

  function submit(line: string) {
    const command = line.trim();
    setValue("");
    setRecall(0);
    if (!command) return;
    if (command.toLowerCase() === "clear") return setEntries([]);
    const output = run(command);
    if (command.toLowerCase() === "play") router.push("/about#play");
    setEntries((all) => [...all, { command, output }]);
  }

  function browse(event: React.KeyboardEvent) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const next = Math.min(entries.length, Math.max(0, recall + (event.key === "ArrowUp" ? 1 : -1)));
    setRecall(next);
    setValue(next ? entries[entries.length - next].command : "");
  }

  return (
    <div className="shell">
      <div
        ref={screen}
        className="shell-screen"
        onClick={() => {
          if (!window.getSelection()?.toString()) input.current?.focus({ preventScroll: true });
        }}
      >
        <div role="log">
          <p>This one works. Type help, or pick a command below.</p>
          {entries.map((entry, i) => (
            <div key={i}>
              <p>
                <span className="prompt">~ $</span> {entry.command}
              </p>
              <pre>{entry.output}</pre>
            </div>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submit(value);
          }}
        >
          <label htmlFor="shell-input" className="prompt">
            <span className="sr-only">Command </span>~ $
          </label>
          <input
            ref={input}
            id="shell-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={browse}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
          />
        </form>
      </div>
      <div className="shell-keys">
        {SUGGESTIONS.map((command) => (
          <button key={command} type="button" onClick={() => submit(command)}>
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
