'use client';

import { useState } from 'react';
import { useAI } from '../context/AIContext';
import { Save, FileText } from 'lucide-react';

export default function PromptEditor() {
    const { prompt, setPrompt, templates, saveTemplate, loadTemplate } = useAI();
    const [newTemplateName, setNewTemplateName] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        if (newTemplateName.trim()) {
            saveTemplate(newTemplateName, prompt);
            setNewTemplateName('');
            setIsSaving(false);
        }
    };

    return (
        <div className="flex flex-col gap-4 h-full">
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Prompt Editor</h2>
                <div className="flex gap-2">
                    <select
                        onChange={(e) => loadTemplate(e.target.value)}
                        className="p-2 text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                        defaultValue=""
                    >
                        <option value="" disabled>Load Template...</option>
                        {templates.map((t) => (
                            <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                    </select>
                    <button
                        onClick={() => setIsSaving(!isSaving)}
                        className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                        title="Save Template"
                    >
                        <Save className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {isSaving && (
                <div className="flex gap-2 items-center p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <input
                        type="text"
                        placeholder="Template Name"
                        value={newTemplateName}
                        onChange={(e) => setNewTemplateName(e.target.value)}
                        className="flex-1 p-1 text-sm bg-transparent border-b border-gray-400 dark:border-gray-600 focus:border-blue-500 outline-none text-gray-900 dark:text-gray-100"
                    />
                    <button
                        onClick={handleSave}
                        className="text-xs px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                        Save
                    </button>
                </div>
            )}

            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your prompt here..."
                className="flex-1 w-full p-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 outline-none resize-none font-mono text-sm"
            />
        </div>
    );
}
