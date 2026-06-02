import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import TagButton from './TagButton';

vi.mock('../../context/FeedContext', () => ({
  useFeedContext: () => ({
    changeTab: vi.fn(),
  }),
}));

function makeTags(n) {
  return Array.from({ length: n }, (_, i) => `tag-${i + 1}`);
}

describe('TagButton', () => {
  it('renders buttons for each tag (up to 50)', () => {
    const { container } = render(<TagButton tagsList={makeTags(10)} />);
    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBe(10);
  });

  it('first 5 tags have tag-highlighted class', () => {
    const { container } = render(<TagButton tagsList={makeTags(10)} />);
    const buttons = container.querySelectorAll('button');
    for (let i = 0; i < 5; i++) {
      expect(buttons[i].className).toContain('tag-highlighted');
    }
  });

  it('tags beyond index 5 do NOT have tag-highlighted class', () => {
    const { container } = render(<TagButton tagsList={makeTags(10)} />);
    const buttons = container.querySelectorAll('button');
    for (let i = 5; i < 10; i++) {
      expect(buttons[i].className).not.toContain('tag-highlighted');
    }
  });

  it('all buttons retain tag-pill and tag-default classes', () => {
    const { container } = render(<TagButton tagsList={makeTags(10)} />);
    const buttons = container.querySelectorAll('button');
    buttons.forEach((btn) => {
      expect(btn.className).toContain('tag-pill');
      expect(btn.className).toContain('tag-default');
    });
  });

  it('fewer than 5 tags highlights all of them', () => {
    const { container } = render(<TagButton tagsList={makeTags(3)} />);
    const buttons = container.querySelectorAll('button');
    buttons.forEach((btn) => {
      expect(btn.className).toContain('tag-highlighted');
    });
  });

  it('exactly 5 tags highlights all 5', () => {
    const { container } = render(<TagButton tagsList={makeTags(5)} />);
    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBe(5);
    buttons.forEach((btn) => {
      expect(btn.className).toContain('tag-highlighted');
    });
  });

  it('6th tag does not have highlight', () => {
    const { container } = render(<TagButton tagsList={makeTags(6)} />);
    const buttons = container.querySelectorAll('button');
    expect(buttons[5].className).not.toContain('tag-highlighted');
  });
});
