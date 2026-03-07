"use client";

import { useState } from "react";
import { Send, Bot, User, Sparkles, X, Plus, Play, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const GenUI_TaskCreated = ({ task }) => (
    <div className="bg-gradient-to-br from-purple-500/10 mt-3 to-blue-500/5 border border-purple-500/30 rounded-xl p-4 shadow-[0_0_20px_rgba(168,85,247,0.1)]">
        <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-purple-400 uppercase tracking-widest">
            <Sparkles className="w-3 h-3" /> Task Created
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-3">
            <h4 className="text-white text-sm font-medium mb-2">{task.title}</h4>
            <div className="flex gap-2 text-xs">
                <span className="bg-orange-500/20 text-orange-400 px-2 rounded-full font-medium">High Priority</span>
                <span className="bg-purple-500/20 text-purple-300 px-2 rounded-full font-medium">To Do</span>
                <span className="text-white/40 flex items-center">{task.dueDate}</span>
            </div>
        </div>
        <div className="flex justify-end mt-3 gap-2">
            <button className="text-xs text-white/40 hover:text-white px-2 transition-colors">Undo</button>
            <button className="text-xs bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 px-3 py-1.5 rounded disabled:opacity-50 transition-colors">View Task</button>
        </div>
    </div>
);

const GenUI_Summary = () => (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4 mt-3">
        <h3 className="text-white font-medium mb-2 flex items-center gap-2"><Info className="w-4 h-4 text-blue-400" /> Adyant Launch Status</h3>
        <div className="space-y-3">
            <div className="flex justify-between text-sm">
                <span className="text-white/60">Total Tasks</span>
                <span className="text-white font-medium">12</span>
            </div>
            <div className="flex justify-between text-sm">
                <span className="text-white/60">Completed</span>
                <span className="text-emerald-400 font-medium">4 (33%)</span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-1/3 h-full"></div>
            </div>
            <p className="text-xs text-white/40 pt-2 border-t border-white/5">
                Navneet completed 3 tasks today. The project is currently on track to hit the MVP deadline.
            </p>
        </div>
    </div>
);

export function AIChatSidebar() {
    const [messages, setMessages] = useState([
        { role: "assistant", text: "Hello! I'm Tambo AI. I can help you manage your project. Ask me to create a task, check progress, or reorganize the board." }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = () => {
        if (!input.trim()) return;

        // Add user message
        const newMsgs = [...messages, { role: "user", text: input }];
        setMessages(newMsgs);
        setInput("");
        setIsTyping(true);

        // Mock AI Response with Generative UI
        setTimeout(() => {
            let aiResponseText = "I've processed your request.";
            let uiComponent = null;

            const lowerInput = input.toLowerCase();

            if (lowerInput.includes("create") || lowerInput.includes("add") || lowerInput.includes("task")) {
                aiResponseText = "I've created the task and added it to the To Do list.";
                uiComponent = <GenUI_TaskCreated task={{ title: input.replace(/create task |add task |task /gi, "").trim() || "New Generative Task", dueDate: "Tomorrow" }} />;
            } else if (lowerInput.includes("summary") || lowerInput.includes("status") || lowerInput.includes("progress")) {
                aiResponseText = "Here is the current project summary:";
                uiComponent = <GenUI_Summary />;
            } else {
                aiResponseText = "I can definitely help with that. Would you like me to create a task or show a summary? (Try 'Create task: Fix the header styling' or 'Show project summary')";
            }

            setMessages([...newMsgs, { role: "assistant", text: aiResponseText, ui: uiComponent }]);
            setIsTyping(false);
        }, 1200);
    };

    return (
        <aside className="w-80 h-screen border-l border-white/10 glass-panel flex flex-col shrink-0 relative overflow-hidden bg-[#0A0A0F]">
            {/* Background glow for AI feel */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[100px] pointer-events-none rounded-full translate-x-1/2 -translate-y-1/2"></div>

            <div className="p-5 border-b border-white/10 flex justify-between items-center relative z-10 glass-panel">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full border border-purple-500/30 bg-purple-500/10 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                        <Bot className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                        <h2 className="text-white font-medium text-sm">Tambo AI Copilot</h2>
                        <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            <span className="text-xs text-white/40">Online</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide flex flex-col relative z-10">
                <AnimatePresence>
                    {messages.map((msg, idx) => (
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.2 }}
                            key={idx}
                            className={cn(
                                "flex flex-col max-w-[90%]",
                                msg.role === "user" ? "self-end items-end" : "self-start items-start"
                            )}
                        >
                            <div className="flex items-end gap-2 mb-1">
                                {msg.role === "assistant" && (
                                    <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 border border-purple-500/20">
                                        <Sparkles className="w-3 h-3 text-purple-400" />
                                    </div>
                                )}

                                <div className={cn(
                                    "p-3 text-sm leading-relaxed rounded-2xl",
                                    msg.role === "user"
                                        ? "bg-gradient-to-tr from-blue-600/80 to-purple-600/80 text-white rounded-br-sm shadow-[0_4px_15px_rgba(168,85,247,0.2)]"
                                        : "bg-white/5 border border-white/10 text-white/80 rounded-bl-sm"
                                )}>
                                    {msg.text}
                                </div>
                            </div>

                            {/* Dynamic UI Injection (Generative UI) */}
                            {msg.ui && (
                                <div className="w-full pl-8">
                                    {msg.ui}
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {isTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 items-center self-start pl-8 my-2">
                            <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                            <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                            <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="p-4 border-t border-white/10 bg-[#0A0A0F] relative z-10">
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full p-1 pl-4 shadow-inner focus-within:border-purple-500/50 focus-within:ring-1 focus-within:ring-purple-500/50 transition-all">
                    <input
                        type="text"
                        placeholder="Ask Tambo AI to create a task..."
                        className="flex-1 bg-transparent border-none outline-none text-white text-sm placeholder:text-white/30"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    />
                    <button
                        onClick={handleSend}
                        className="w-8 h-8 rounded-full bg-purple-500 hover:bg-purple-600 flex items-center justify-center text-white transition-colors disabled:opacity-50"
                        disabled={!input.trim()}
                    >
                        <Send className="w-4 h-4 ml-0.5" />
                    </button>
                </div>
                <div className="text-[10px] text-center mt-3 text-white/30 tracking-wider uppercase">Tambo SDK Generative UI Demo</div>
            </div>
        </aside>
    );
}
