import { setProjectAnnotations } from '@storybook/vue3';
import * as preview from '../.storybook/preview';

// Apply global decorators and parameters from .storybook/preview.ts
setProjectAnnotations(preview);
