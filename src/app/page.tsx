'use client';

import { AIProvider } from '../context/AIContext';
import ThemeToggle from '../components/ThemeToggle';
import ModelSelector from '../components/ModelSelector';
import ParametersPanel from '../components/ParametersPanel';
import PromptEditor from '../components/PromptEditor';
import ChatArea from '../components/ChatArea';

export default function Home() {
  return (
    <AIProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-black transition-colors">
        {/* Header */}
        <header className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">AI</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Playground</h1>
          </div>
          <ThemeToggle />
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left Sidebar - Controls */}
          <aside className="w-full md:w-80 flex flex-col gap-6 p-4 border-r border-gray-200 dark:border-gray-800 overflow-y-auto bg-gray-50 dark:bg-black">
            <ModelSelector />
            <ParametersPanel />
            <div className="flex-1 min-h-[200px]">
              <PromptEditor />
            </div>
          </aside>

          {/* Right Area - Chat/Output */}
          <section className="flex-1 p-4 h-full overflow-hidden">
            <ChatArea />
          </section>
        </main>
      </div>
    </AIProvider>
  );
}
