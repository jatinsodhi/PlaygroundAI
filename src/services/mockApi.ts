export interface Model {
    id: string;
    name: string;
    provider: string;
    description: string;
}

export interface Template {
    id: string;
    name: string;
    content: string;
}

const MOCK_MODELS: Model[] = [
    { id: 'gpt-4o', name: 'GPT-4o', provider: 'OpenAI', description: 'Most capable model for complex tasks' },
    { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', provider: 'OpenAI', description: 'High-intelligence model' },
    { id: 'claude-3-opus', name: 'Claude 3 Opus', provider: 'Anthropic', description: 'Powerful model for highly complex tasks' },
    { id: 'claude-3-sonnet', name: 'Claude 3 Sonnet', provider: 'Anthropic', description: 'Balance of intelligence and speed' },
    { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro', provider: 'Google', description: 'Mid-size multimodal model' },
];

const MOCK_TEMPLATES: Template[] = [
    { id: '1', name: 'Summarize Text', content: 'Please summarize the following text into a concise paragraph:\n\n[Insert Text Here]' },
    { id: '2', name: 'Code Review', content: 'Review the following code for bugs, performance issues, and best practices:\n\n```\n[Insert Code Here]\n```' },
    { id: '3', name: 'Creative Writing', content: 'Write a short story about a robot who discovers emotions. The tone should be melancholic but hopeful.' },
];

export const fetchModels = async (): Promise<Model[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_MODELS), 500);
    });
};

export const fetchTemplates = async (): Promise<Template[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_TEMPLATES), 500);
    });
};

export const mockChatResponse = async (prompt: string, modelId: string): Promise<string> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`This is a mock response from **${modelId}** for the prompt:\n\n> ${prompt}\n\nHere is some simulated content to demonstrate the UI capabilities.`);
        }, 1500);
    });
}
