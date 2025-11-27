import type { Meta, StoryObj } from '@storybook/react';
import ChatArea from '../components/ChatArea';

const meta: Meta<typeof ChatArea> = {
    title: 'Components/ChatArea',
    component: ChatArea,
    parameters: {
        layout: 'fullscreen',
    },
    decorators: [
        (Story) => (
            <div className="h-[600px] p-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ChatArea>;

export const Default: Story = {};
