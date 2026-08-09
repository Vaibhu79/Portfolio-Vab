import React, { useState, useEffect, useRef } from 'react';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputVal, setInputVal] = useState('');
    const [messages, setMessages] = useState([
        {
            sender: 'bot',
            text: "Hi! I'm Vaibhav's AI Assistant. Ask me anything about his skills, projects, or work experience!"
        }
    ]);
    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef(null);

    const SUGGESTED_QUESTIONS = [
        "What mobile & web applications has Vaibhav developed?",
        "What is Vaibhav's professional work experience?"
    ];

    // Auto-scroll to the bottom of the message list
    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen]);

    // Core function to send message to the API
    const sendMessageToAPI = async (text) => {
        // 1. Add user message and set loader
        setMessages((prev) => [...prev, { sender: 'user', text }]);
        setLoading(true);

        // Dynamic API URL detection:
        // Localhost par local port call hoga, Vercel par live Render backend call hoga.
        const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
            ? "http://127.0.0.1:8000/chat"
            : "https://vaibhav-portfolio-bot.onrender.com/chat"; // Render URL placeholder (Change if needed)

        try {
            // 2. Fetch answer from the backend
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ question: text }),
            });

            if (!response.ok) {
                throw new Error("Network response was not ok");
            }

            const data = await response.json();

            // 3. Append bot response to the messages
            setMessages((prev) => [...prev, { sender: 'bot', text: data.answer }]);
        } catch (error) {
            console.error("Chat API Error:", error);
            setMessages((prev) => [
                ...prev,
                {
                    sender: 'bot',
                    text: "I'm sorry, I'm having trouble connecting to my server. Make sure the backend is running."
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!inputVal.trim() || loading) return;

        const userText = inputVal.trim();
        setInputVal('');
        await sendMessageToAPI(userText);
    };

    const handleSuggestedClick = async (question) => {
        if (loading) return;
        await sendMessageToAPI(question);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 font-sans">
            {/* Premium Floating Action Button (Pill shape when closed, circular when open) */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-all duration-300 active:scale-95 z-50 ${
                    isOpen ? 'w-14 h-14 rounded-full justify-center' : 'px-5 py-3.5 rounded-full'
                }`}
                aria-label="Toggle Chat"
            >
                {isOpen ? (
                    // CLOSE ICON (X)
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                ) : (
                    // CHAT ICON + TEXT
                    <>
                        <svg
                            className="w-5 h-5 animate-pulse"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                            />
                        </svg>
                        <span className="text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap">
                            Chat with Vaibhav's AI
                        </span>
                    </>
                )}
            </button>

            {/* Chat Window Panel */}
            {isOpen && (
                <div className="absolute bottom-20 right-0 w-[90vw] max-w-[380px] sm:w-[380px] h-[490px] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
                    {/* Header section */}
                    <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center gap-3">
                        <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                        <div>
                            <h4 className="text-sm font-bold text-white">Ask Vaibhav's AI</h4>
                            <p className="text-[10px] text-slate-400">Powered by Groq API</p>
                        </div>
                    </div>

                    {/* Conversation history area */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-900/50">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[75%] p-3 rounded-2xl text-sm leading-relaxed ${
                                        msg.sender === 'user'
                                            ? 'bg-blue-600 text-white rounded-tr-none shadow-md'
                                            : 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700/50'
                                    }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}

                        {/* AI Typing loading bubble */}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-slate-800 text-slate-400 border border-slate-700/50 p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow-sm">
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Suggested Questions Quick Tags */}
                    <div className="px-4 py-2 border-t border-slate-800/60 bg-slate-950/30 flex flex-col gap-1.5">
                        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Frequently Asked:</p>
                        <div className="flex flex-col gap-1">
                            {SUGGESTED_QUESTIONS.map((q, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleSuggestedClick(q)}
                                    disabled={loading}
                                    className="text-left text-xs bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-300 px-3 py-2 rounded-lg border border-slate-700/40 transition-colors"
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Message input form */}
                    <form
                        onSubmit={handleSend}
                        className="p-3 border-t border-slate-800 bg-slate-950 flex gap-2 items-center"
                    >
                        <input
                            type="text"
                            value={inputVal}
                            onChange={(e) => setInputVal(e.target.value)}
                            placeholder="Ask me about Vaibhav..."
                            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                            disabled={loading}
                        />
                        <button
                            type="submit"
                            disabled={loading || !inputVal.trim()}
                            className="w-9 h-9 bg-blue-600 disabled:bg-slate-800 disabled:text-slate-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center transition-colors"
                        >
                            <svg
                                className="w-4 h-4 transform rotate-90"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
							</svg>
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Chatbot;