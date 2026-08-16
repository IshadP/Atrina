"use client";

import React, { useState } from "react";
import Icon from "../Icon";

interface FlowAIAssistantProps {
  onTriggerNotification?: (title: string, message: string, icon: string) => void;
  onLogEvent?: (event: string) => void;
}

export const FlowAIAssistant: React.FC<FlowAIAssistantProps> = ({ onTriggerNotification, onLogEvent }) => {
  const [query, setQuery] = useState<string>("");
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [messages, setMessages] = useState<Array<{ sender: "user" | "ai"; text: string; actionCard?: string }>>([
    {
      sender: "ai",
      text: "Hello! I am Atrina AI 3.0. How can I assist your workflow today?",
    },
  ]);

  const presetPrompts = [
    "Summarize Q3 metrics",
    "Schedule team sync tomorrow",
    "Analyze device performance",
  ];

  const handleSend = (textToSend?: string) => {
    const promptText = textToSend || query;
    if (!promptText.trim()) return;

    onLogEvent?.(`AI Prompt Sent: "${promptText}"`);
    setMessages((prev) => [...prev, { sender: "user", text: promptText }]);
    setQuery("");
    setIsThinking(true);

    setTimeout(() => {
      setIsThinking(false);
      let aiReply = "I have analyzed your query across your connected workspace telemetry.";
      let card: string | undefined = undefined;

      if (promptText.toLowerCase().includes("summarize") || promptText.toLowerCase().includes("metrics")) {
        aiReply = "Here is your Q3 performance executive summary:";
        card = "Metrics: Revenue +28%, Latency -14ms, System Uptime 99.99%";
      } else if (promptText.toLowerCase().includes("schedule") || promptText.toLowerCase().includes("team")) {
        aiReply = "I have set up a meeting invitation for tomorrow at 10:00 AM PST.";
        card = "Event: Team Sync • 10:00 AM • Google Meet";
        onTriggerNotification?.("Calendar Event", "Team Sync scheduled for 10:00 AM", "event");
      } else {
        aiReply = "Device performance is optimal. Neural Engine efficiency is running at 98.4%.";
      }

      setMessages((prev) => [...prev, { sender: "ai", text: aiReply, actionCard: card }]);
      onLogEvent?.(`AI Response Generated for: "${promptText}"`);
    }, 1400);
  };

  const toggleMic = () => {
    setIsListening((prev) => {
      const nextState = !prev;
      if (nextState) {
        onLogEvent?.("AI Voice Mode Listening...");
        setTimeout(() => {
          setIsListening(false);
          handleSend("Analyze device performance");
        }, 2800);
      }
      return nextState;
    });
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-white p-4 justify-between select-none">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
            <Icon name="auto_awesome" size={18} className="text-cyan-400" fill />
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wide uppercase text-slate-400">Atrina Neural</h3>
            <p className="text-sm font-bold text-slate-100">AI Assistant</p>
          </div>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/50">
          v3.0 Dynamic
        </span>
      </div>

      {/* Chat Messages Log */}
      <div className="flex-1 my-3 overflow-y-auto no-scrollbar space-y-3 pr-1">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
            <div
              className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                msg.sender === "user"
                  ? "bg-indigo-600 text-white rounded-br-none"
                  : "bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none shadow-md"
              }`}
            >
              {msg.text}
              {msg.actionCard && (
                <div className="mt-2.5 p-2.5 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-cyan-300 font-mono text-[11px] flex items-center gap-2">
                  <Icon name="sparkles" size={16} className="text-cyan-400 shrink-0" fill />
                  <span>{msg.actionCard}</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono p-2 bg-slate-900/60 rounded-xl border border-slate-800 w-fit">
            <Icon name="psychology" size={16} className="animate-spin text-cyan-400" />
            <span>Neural Engine thinking...</span>
          </div>
        )}

        {isListening && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950 via-slate-900 to-indigo-950 border border-cyan-500/40 text-center space-y-2 my-2">
            <p className="text-xs font-semibold text-cyan-300">Listening to Voice Input...</p>
            {/* Live Audio Waveform Animation */}
            <div className="flex items-center justify-center gap-1.5 h-8">
              <div className="w-1.5 bg-cyan-400 rounded-full animate-waveform-1" />
              <div className="w-1.5 bg-indigo-400 rounded-full animate-waveform-2" />
              <div className="w-1.5 bg-purple-400 rounded-full animate-waveform-3" />
              <div className="w-1.5 bg-cyan-400 rounded-full animate-waveform-4" />
              <div className="w-1.5 bg-indigo-400 rounded-full animate-waveform-5" />
            </div>
            <p className="text-[10px] text-slate-400">Say prompt or tap stop</p>
          </div>
        )}
      </div>

      {/* Preset Chips */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-2">
        {presetPrompts.map((p, i) => (
          <button
            key={i}
            onClick={() => handleSend(p)}
            className="px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 text-[11px] border border-slate-800 whitespace-nowrap shrink-0 transition-colors"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input Dock */}
      <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
        <button
          onClick={toggleMic}
          className={`p-2 rounded-xl border transition-all ${
            isListening
              ? "bg-red-500/20 border-red-500 text-red-400 animate-pulse"
              : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
          }`}
          title="Voice Command"
        >
          <Icon name="mic" size={18} fill={isListening} />
        </button>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask AI assistant..."
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
        />
        <button
          onClick={() => handleSend()}
          className="p-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-colors"
        >
          <Icon name="send" size={18} />
        </button>
      </div>
    </div>
  );
};

export default FlowAIAssistant;
