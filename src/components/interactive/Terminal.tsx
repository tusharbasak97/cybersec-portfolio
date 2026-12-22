"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import { terminalCommands } from "@/lib/constants";

interface TerminalLine {
  type: "input" | "output";
  content: string;
}

export default function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "output", content: "Welcome to CyberSec Terminal v2.0" },
    { type: "output", content: 'Type "help" for available commands.\n' },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const initialRender = useRef(true);

  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }
    if (bottomRef.current) {
      const container = bottomRef.current.parentElement;
      if (container) {
        container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
      }
    }
  }, [lines]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: TerminalLine[] = [
      ...lines,
      { type: "input", content: cmd },
    ];

    if (trimmed === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    const response = terminalCommands[trimmed];
    if (response) {
      newLines.push({ type: "output", content: response });
    } else if (trimmed) {
      newLines.push({
        type: "output",
        content: `bash: ${trimmed}: command not found\nType "help" for available commands.`,
      });
    }

    setLines(newLines);
    setHistory([trimmed, ...history]);
    setHistoryIndex(-1);
    setInput("");
  };

    const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      // Simple autocomplete
      const commands = Object.keys(terminalCommands);
      const match = commands.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <section id="terminal" className="relative bg-[#05070D] py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader
          badge="Interactive"
          title="Terminal"
          subtitle="Explore my profile through an interactive Linux terminal. Try typing 'help' to get started."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-xl border border-white/[0.08]"
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-white/[0.06] bg-[#0B1120] px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#EF4444]" />
              <span className="h-3 w-3 rounded-full bg-[#F59E0B]" />
              <span className="h-3 w-3 rounded-full bg-[#22C55E]" />
            </div>
            <span className="flex-1 text-center font-mono text-xs text-[#9CA3AF]">
              tushar@cybersec:~
            </span>
          </div>

          {/* Terminal body */}
          <div
            className="h-[400px] overflow-y-auto bg-[#05070D] p-4 font-mono text-sm sm:h-[500px] cursor-text"
            onClick={() => inputRef.current?.focus()}
          >
            {lines.map((line, i) => (
              <div key={i} className="mb-1">
                {line.type === "input" ? (
                  <div className="flex items-center gap-2">
                    <span className="text-[#00FF9D]">tushar@cybersec</span>
                    <span className="text-[#9CA3AF]">:</span>
                    <span className="text-[#00D4FF]">~</span>
                    <span className="text-[#9CA3AF]">$</span>
                    <span className="text-white">{line.content}</span>
                  </div>
                ) : (
                  <pre className="whitespace-pre-wrap text-[#9CA3AF] leading-relaxed">
                    {line.content}
                  </pre>
                )}
              </div>
            ))}

            {/* Input line */}
            <div className="flex items-center gap-2">
              <span className="text-[#00FF9D]">tushar@cybersec</span>
              <span className="text-[#9CA3AF]">:</span>
              <span className="text-[#00D4FF]">~</span>
              <span className="text-[#9CA3AF]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-white outline-none caret-[#00FF9D]"
                spellCheck={false}
                aria-label="Terminal input"
              />
            </div>
            <div ref={bottomRef} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
