import { describe, it, expect } from 'vitest';

import { mount } from '@vue/test-utils';
import Content from '../HomeContent.vue';

// jsdom has no canvas, and the chart's export format check fails without toDataURL
HTMLCanvasElement.prototype.toDataURL = () => 'data:,';

describe('Content', () => {
  it('renders properly', () => {
    const wrapper = mount(Content, { props: { text: 'count' } });
    expect(wrapper.find('.dxc-chart').exists()).toBe(true);
  });
});
