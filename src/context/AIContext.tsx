'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Model, Template, fetchModels, fetchTemplates, mockChatResponse } from '../services/mockApi';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
}

interface AIContextType {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
    models: Model[];
    selectedModel: string;
    setSelectedModel: (id: string) => void;
    prompt: string;
    setPrompt: (text: string) => void;
    temperature: number;
    setTemperature: (val: number) => void;
    maxTokens: number;
    setMaxTokens: (val: number) => void;
    templates: Template[];
    saveTemplate: (name: string, content: string) => void;
    loadTemplate: (templateId: string) => void;
    messages: Message[];
    sendMessage: () => Promise<void>;
    isGenerating: boolean;
    clearChat: () => void;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

export const AIProvider = ({ children }: { children: ReactNode }) => {
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');
    const [models, setModels] = useState<Model[]>([]);
    const [selectedModel, setSelectedModel] = useState<string>('');
    const [prompt, setPrompt] = useState<string>('');
    const [temperature, setTemperature] = useState<number>(0.7);
    const [maxTokens, setMaxTokens] = useState<number>(2048);
    const [templates, setTemplates] = useState<Template[]>([]);
    const [messages, setMessages] = useState<Message[]>([]);
    const [isGenerating, setIsGenerating] = useState<boolean>(false);

    // Initialize theme from local storage
    useEffect(() => {
        const storedTheme = localStorage.getItem('theme') as 'light' | 'dark';
        if (storedTheme) {
            setTheme(storedTheme);
            document.documentElement.classList.toggle('dark', storedTheme === 'dark');
        } else {
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
    };

    // Fetch initial data
    useEffect(() => {
        const initData = async () => {
            const [fetchedModels, fetchedTemplates] = await Promise.all([
                fetchModels(),
                fetchTemplates()
            ]);
            setModels(fetchedModels);
            setTemplates(fetchedTemplates);
            if (fetchedModels.length > 0) {
                setSelectedModel(fetchedModels[0].id);
            }
        };
        initData();
    }, []);

    const saveTemplate = (name: string, content: string) => {
        const newTemplate: Template = {
            id: Date.now().toString(),
            name,
            content,
        };
        setTemplates([...templates, newTemplate]);
    };

    const loadTemplate = (templateId: string) => {
        const template = templates.find(t => t.id === templateId);
        if (template) {
            setPrompt(template.content);
        }
    };

    const sendMessage = async () => {
        if (!prompt.trim() || !selectedModel) return;

        const userMsg: Message = { role: 'user', content: prompt, timestamp: Date.now() };
        setMessages(prev => [...prev, userMsg]);
        setIsGenerating(true);

        // Clear prompt after sending? Maybe keep it for now as per some UIs, but usually it clears.
        // Let's keep it for now or clear it? Let's clear it.
        // setPrompt(''); 

        try {
            const responseContent = await mockChatResponse(prompt, selectedModel);
            const assistantMsg: Message = { role: 'assistant', content: responseContent, timestamp: Date.now() };
            setMessages(prev => [...prev, assistantMsg]);
        } catch (error) {
            console.error("Failed to generate response", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const clearChat = () => {
        setMessages([]);
    };

    return (
        <AIContext.Provider value={{
            theme, toggleTheme,
            models, selectedModel, setSelectedModel,
            prompt, setPrompt,
            temperature, setTemperature,
            maxTokens, setMaxTokens,
            templates, saveTemplate, loadTemplate,
            messages, sendMessage, isGenerating, clearChat
        }}>
            {children}
        </AIContext.Provider>
    );
};

export const useAI = () => {
    const context = useContext(AIContext);
    if (context === undefined) {
        throw new Error('useAI must be used within an AIProvider');
    }
    return context;
};
