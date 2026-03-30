import { useState, useRef, useCallback } from "react";

interface InputBarProps {
  onSendText: (text: string) => void;
  onSendKey: (key: string) => void;
  disabled?: boolean;
}

const QUICK_ACTIONS = [
  { label: "Approve", text: "y\n", color: "#4caf50" },
  { label: "Enter", key: "return", color: "#2196f3" },
  { label: "Ctrl+C", key: "ctrl+c", color: "#f44336" },
  { label: "/exit", text: "/exit\n", color: "#ff9800" },
] as const;

export function InputBar({ onSendText, onSendKey, disabled }: InputBarProps) {
  const [input, setInput] = useState("");
  const [expanded, setExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = useCallback(() => {
    if (!input.trim()) return;
    onSendText(input + "\n");
    setInput("");
    inputRef.current?.focus();
  }, [input, onSendText]);

  return (
    <div
      style={{
        backgroundColor: "#16213e",
        borderTop: "1px solid #2a2a4e",
        padding: "6px 8px",
        paddingBottom: "calc(6px + env(safe-area-inset-bottom))",
        flexShrink: 0,
      }}
    >
      {/* Quick Actions */}
      <div
        style={{
          display: "flex",
          gap: 6,
          marginBottom: expanded ? 6 : 0,
        }}
      >
        {QUICK_ACTIONS.map((action) => (
          <button
            key={action.label}
            disabled={disabled}
            onClick={() => {
              if ("key" in action && action.key) onSendKey(action.key);
              else if ("text" in action && action.text) onSendText(action.text);
            }}
            style={{
              flex: 1,
              padding: "8px 4px",
              backgroundColor: action.color + "22",
              border: `1px solid ${action.color}66`,
              borderRadius: 6,
              color: action.color,
              fontSize: 13,
              fontWeight: 600,
              cursor: disabled ? "not-allowed" : "pointer",
              opacity: disabled ? 0.5 : 1,
              WebkitTapHighlightColor: "transparent",
            }}
          >
            {action.label}
          </button>
        ))}
        <button
          onClick={() => setExpanded((e) => !e)}
          style={{
            width: 36,
            padding: "8px 0",
            backgroundColor: expanded ? "#e0e0e022" : "transparent",
            border: "1px solid #e0e0e044",
            borderRadius: 6,
            color: "#e0e0e0",
            fontSize: 16,
            cursor: "pointer",
            WebkitTapHighlightColor: "transparent",
          }}
        >
          {expanded ? "\u2715" : "\u2328"}
        </button>
      </div>

      {/* Text Input (expandable) */}
      {expanded && (
        <div style={{ display: "flex", gap: 6 }}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder="Send text..."
            disabled={disabled}
            autoFocus
            style={{
              flex: 1,
              padding: "8px 12px",
              backgroundColor: "#1a1a2e",
              border: "1px solid #2a2a4e",
              borderRadius: 6,
              color: "#e0e0e0",
              fontSize: 14,
              outline: "none",
            }}
          />
          <button
            onClick={handleSubmit}
            disabled={disabled || !input.trim()}
            style={{
              padding: "8px 16px",
              backgroundColor: "#2196f322",
              border: "1px solid #2196f366",
              borderRadius: 6,
              color: "#2196f3",
              fontSize: 13,
              fontWeight: 600,
              cursor: disabled || !input.trim() ? "not-allowed" : "pointer",
              opacity: disabled || !input.trim() ? 0.5 : 1,
              WebkitTapHighlightColor: "transparent",
            }}
          >
            Send
          </button>
        </div>
      )}
    </div>
  );
}
