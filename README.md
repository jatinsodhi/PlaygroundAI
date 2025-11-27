# AI Interface Prototype

A polished, frontend-only prototype of an AI interface, built with Next.js, Tailwind CSS, and TypeScript.

## 1. Research

### Reviewed Platforms
1.  **OpenAI (ChatGPT)**: A clean, minimalist interface focused on the chat stream. Key features include a sidebar for history, a model selector at the top, and a simple input area.
2.  **Anthropic (Claude)**: Warm and professional design. Standout features include "Artifacts" for previewing content alongside the chat and a focus on readability.
3.  **Microsoft Copilot**: Integrated and functional. Features distinct "Conversation Styles" (Creative, Balanced, Precise) and strong integration with web search.
4.  **OpenAI Playground**: A more technical interface for developers. Features a "Parameters" panel (Temperature, Max Tokens) and a "System" message editor.

### Chosen Features
Based on the review, this prototype combines the following features:
1.  **Model Selector**: A prominent dropdown to switch between simulated models (e.g., GPT-4, Claude 3.5).
2.  **Parameters Panel**: A side panel (inspired by Playground) to adjust settings like Temperature and Max Tokens, giving users more control.
3.  **Prompt Editor**: A dedicated area to edit and load prompt templates, useful for power users.
4.  **Chat Interface**: A polished chat stream with distinct user/AI bubbles and copy functionality.
5.  **Theme Toggle**: Essential for modern developer tools (Light/Dark mode).
6.  **Responsive Design**: A layout that adapts from desktop to mobile.

## 2. Design

### Design System
The design aims for a "Premium AI" aesthetic—clean, modern, and focused.

-   **Typography**: `Inter` (via `next/font/google`) for a clean, highly readable sans-serif look.
-   **Colors**:
    -   **Primary**: A deep, rich violet/indigo for accents (inspired by modern AI branding).
    -   **Background**: Clean white (Light) and deep slate/gray (Dark) to reduce eye strain.
    -   **Surface**: Subtle grays for cards and sidebars.
-   **Spacing**: Generous padding and rounded corners (`rounded-xl` or `rounded-2xl`) for a friendly feel.
-   **Effects**: Subtle shadows and glassmorphism (backdrop-blur) for floating elements like the header.

### Tailwind Mapping
-   `bg-background` / `text-foreground`: Main app colors.
-   `bg-card` / `text-card-foreground`: For panels and message bubbles.
-   `primary`: The main accent color.
-   `muted`: For secondary text and inactive elements.

## 3. Development

### Tech Stack
-   **Framework**: Next.js 14 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS
-   **Components**: React Functional Components
-   **State**: React Context (`ThemeContext`, `ChatContext`)
-   **Icons**: Lucide React

### Setup
1.  Clone the repository.
2.  Run `npm install`.
3.  Run `npm run dev` to start the development server.
4.  Run `npm run storybook` to view the component library.
