import type { Meta, StoryObj } from '@storybook/react';
import PromptEditor from '../components/PromptEditor';

const meta: Meta<typeof PromptEditor> = {
    title: 'Components/PromptEditor',
    component: PromptEditor,
    parameters: {
        layout: 'fullscreen',
    },
    decorators: [
        (Story) => (
            <div className="h-[500px] p-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof PromptEditor>;

export const Default: Story = {};
