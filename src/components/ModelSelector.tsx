'use client';

import { useAI } from '../context/AIContext';

export default function ModelSelector() {
    const { models, selectedModel, setSelectedModel } = useAI();

    return (
        <div className="flex flex-col gap-2">
            <label htmlFor="model-select" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Model
            </label>
            <select
                id="model-select"
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            >
                {models.map((model) => (
                    <option key={model.id} value={model.id}>
                        {model.name}
                    </option>
                ))}
            </select>
            <p className="text-xs text-gray-500 dark:text-gray-400">
                {models.find(m => m.id === selectedModel)?.description}
            </p>
        </div>
    );
}
