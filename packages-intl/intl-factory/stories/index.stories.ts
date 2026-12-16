import {
  Meta
} from '@storybook/react-vite';

export default {
  title: 'IntlFactory',
  parameters: {
    layout: 'padded'
  },
  tags: ['autodocs']
} satisfies Meta;

export { default as Default } from './story-default';
