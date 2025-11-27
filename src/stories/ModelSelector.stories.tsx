import type { Meta, StoryObj } from '@storybook/react';
import ModelSelector from '../components/ModelSelector';

const meta: Meta<typeof ModelSelector> = {
    title: 'Components/ModelSelector',
    component: ModelSelector,
    parameters: {
        layout: 'centered',
    },
};

export default meta;
type Story = StoryObj<typeof ModelSelector>;

export const Default: Story = {};
