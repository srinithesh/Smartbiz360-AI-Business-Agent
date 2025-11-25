import React, { useState, useRef, useEffect } from 'react';
import backendClient from '../../api/backendClient';
import Button from '../ui/Button';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'ai';
}

const SmartBizChat: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: 'Hi! I am your SmartBiz Agent. Ask me about your rentals or orders.', sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            // Using full URL as requested (adjusted to port 4000 where server runs)
            const res = await backendClient.post('http://localhost:4000/api/v1/agent/query', { message: userMsg.text });
            const aiMsg: Message = { id: (Date.now() + 1).toString(), text: res.data.reply, sender: 'ai' };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error: any) {
            console.error("Chat failed", error);
            // Graceful error handling using the response from backend if available, or fallback
            const fallbackMsg = "AI Agent is temporarily unavailable. Please try again.";
            const errorText = error.response?.data?.reply || fallbackMsg;

            const errorMsg: Message = { id: (Date.now() + 1).toString(), text: errorText, sender: 'ai' };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 w-80 md:w-96 h-96 bg-surface dark:bg-surface-variant border border-outline rounded-lg shadow-xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
                    <div className="bg-primary p-3 flex justify-between items-center">
                        <h3 className="text-white font-bold flex items-center gap-2">
                            ✨ SmartBiz AI
                        </h3>
                        <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">
                            ✕
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background">
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-lg text-sm ${msg.sender === 'user'
                                    ? 'bg-primary text-white rounded-br-none'
                                    : 'bg-surface-variant border border-outline text-on-surface rounded-bl-none'
                                    }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-surface-variant border border-outline text-on-surface p-3 rounded-lg rounded-bl-none text-sm italic">
                                    Connecting...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <form onSubmit={handleSend} className="p-3 border-t border-outline bg-surface">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                placeholder="Ask about rent, orders..."
                                className="flex-1 p-2 rounded-md border border-gray-300 bg-surface-variant text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="bg-primary text-white p-2 rounded-md hover:bg-primary/90 disabled:opacity-50"
                            >
                                ➤
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="h-14 w-14 rounded-full bg-primary text-white shadow-lg flex items-center justify-center hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
            >
                {isOpen ? (
                    <span className="text-2xl">✕</span>
                ) : (
                    <span className="text-2xl">🤖</span>
                )}
            </button>
        </div>
    );
};

export default SmartBizChat;
