'use client';

import { useAI } from '../context/AIContext';

export default function ParametersPanel() {
    const { temperature, setTemperature, maxTokens, setMaxTokens } = useAI();

    return (
        <div className="flex flex-col gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
                Parameters
            </h3>

            <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                    <label htmlFor="temp-slider" className="text-sm text-gray-700 dark:text-gray-300">Temperature</label>
                    <span className="text-sm font-mono text-gray-500 dark:text-gray-400">{temperature}</span>
                </div>
                <input
                    id="temp-slider"
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="max-tokens" className="text-sm text-gray-700 dark:text-gray-300">Max Tokens</label>
                <input
                    id="max-tokens"
                    type="number"
                    value={maxTokens}
                    onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                    className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>
        </div>
    );
}
