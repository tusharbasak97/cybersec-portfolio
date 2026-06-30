"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { keyboardShortcuts } from "@/lib/constants";

export default function KeyboardShortcuts() {
  const [showModal, setShowModal] = useState(false);
  const pendingKeyRef = useRef<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture when user is typing in inputs
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      // Don't capture if modifier keys are held (except for Ctrl+K which is handled by CommandPalette)
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();

      // Handle single-key shortcut: ?
      if (key === "?" || (e.shiftKey && key === "/")) {
        e.preventDefault();
        setShowModal((prev) => !prev);
        return;
      }

      // Two-key sequences: g + <key>
      if (pendingKeyRef.current === "g") {
        pendingKeyRef.current = null;
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        const shortcut = keyboardShortcuts.find(
          (s) => s.keys.length === 2 && s.keys[0] === "g" && s.keys[1] === key
        );

        if (shortcut) {
          e.preventDefault();
          if (shortcut.action === "shortcuts") {
            setShowModal((prev) => !prev);
          } else {
            const el = document.querySelector(shortcut.action);
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }
        }
        return;
      }

      if (key === "g") {
        pendingKeyRef.current = "g";
        // Reset after 1 second if no second key pressed
        timeoutRef.current = setTimeout(() => {
          pendingKeyRef.current = null;
        }, 1000);
        return;
      }

      // Escape closes modal
      if (key === "escape") {
        setShowModal(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {showModal && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
            className="fixed left-1/2 top-[15%] z-[101] w-full max-w-md -translate-x-1/2 overflow-hidden rounded-xl border border-white/[0.08] bg-[#111827]/95 shadow-2xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
              <h3 className="text-sm font-semibold text-white">Keyboard Shortcuts</h3>
              <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-[#9CA3AF]">
                ESC
              </kbd>
            </div>

            {/* Shortcuts list */}
            <div className="max-h-80 overflow-y-auto p-3">
              <div className="mb-2 px-2 text-[10px] font-medium uppercase tracking-wider text-[#9CA3AF]/50">
                Navigation
              </div>
              {keyboardShortcuts.map((shortcut) => (
                <div
                  key={shortcut.label}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#9CA3AF] hover:bg-white/[0.03]"
                >
                  <span>{shortcut.label}</span>
                  <div className="flex items-center gap-1">
                    {shortcut.keys.map((k, i) => (
                      <span key={i}>
                        <kbd className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#00FF9D]">
                          {k}
                        </kbd>
                        {i < shortcut.keys.length - 1 && (
                          <span className="mx-0.5 text-[#9CA3AF]/30">+</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              <div className="mt-3 mb-2 px-2 text-[10px] font-medium uppercase tracking-wider text-[#9CA3AF]/50">
                Other
              </div>
              <div className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#9CA3AF] hover:bg-white/[0.03]">
                <span>Command Palette</span>
                <div className="flex items-center gap-1">
                  <kbd className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#00FF9D]">
                    Ctrl
                  </kbd>
                  <span className="mx-0.5 text-[#9CA3AF]/30">+</span>
                  <kbd className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#00FF9D]">
                    K
                  </kbd>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-white/[0.06] px-5 py-2.5 text-center">
              <span className="text-[10px] text-[#9CA3AF]/40 font-mono">
                Press <kbd className="text-[#00FF9D]">?</kbd> to toggle this panel
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
