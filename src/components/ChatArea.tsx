'use client';

import { useAI } from '../context/AIContext';
import { Copy, Download, Send, Trash2, Check } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

export default function ChatArea() {
    const { messages, sendMessage, isGenerating, clearChat } = useAI();
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [copiedId, setCopiedId] = useState<number | null>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleCopy = (content: string, idx: number) => {
        try {
            navigator.clipboard.writeText(content);
            setCopiedId(idx);
            // setTimeout(() => setCopiedId(null), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleDownload = () => {
        const jsonString = JSON.stringify(messages, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat-history-${new Date().toISOString()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Output</h2>
                <div className="flex gap-2">
                    <button
                        onClick={clearChat}
                        className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                        title="Clear Chat"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={handleDownload}
                        className="p-2 text-gray-500 hover:text-blue-500 transition-colors"
                        title="Download JSON"
                    >
                        <Download className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400 dark:text-gray-600">
                        <p>No messages yet. Start by sending a prompt.</p>
                    </div>
                )}
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`flex flex-col gap-2 p-4 rounded-lg ${msg.role === 'user'
                            ? 'bg-blue-50 text-gray-400 dark:bg-blue-900/20 ml-12 border border-blue-100 dark:border-blue-800'
                            : 'bg-white text-black dark:bg-gray-800 mr-12 border border-gray-200 dark:border-gray-700'
                            }`}
                    >
                        <div className="flex justify-between items-start">
                            <span className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400">
                                {msg.role}
                            </span>
                            <button
                                onClick={() => handleCopy(msg.content, idx)}
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                                title="Copy"
                            >
                                {copiedId === idx ? (
                                    <Check className="w-3 h-3 text-green-500" />
                                ) : (
                                    <Copy className="w-3 h-3" />
                                )}
                            </button>
                        </div>
                        <div className="prose dark:prose-invert max-w-none text-sm whitespace-pre-wrap">
                            {msg.content}
                        </div>
                    </div>
                ))}
                {isGenerating && (
                    <div className="flex items-center gap-2 p-4 text-gray-500 dark:text-gray-400 animate-pulse">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-75" />
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-150" />
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <button
                    onClick={sendMessage}
                    disabled={isGenerating}
                    className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                    <Send className="w-4 h-4" />
                    Generate Response
                </button>
            </div>
        </div>
    );
}
