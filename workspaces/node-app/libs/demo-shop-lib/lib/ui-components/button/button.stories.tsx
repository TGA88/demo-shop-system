import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta: Meta<typeof Button> = { title: 'ui-components/Button', component: Button };
export default meta;

export const Primary: StoryObj<typeof Button> = { args: { label: 'Buy now' } };
