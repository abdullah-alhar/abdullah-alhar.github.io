import '@testing-library/jest-dom/vitest';
import { beforeEach, vi } from 'vitest';

export const mediaState = {
  reducedMotion: false,
};

function createMatchMedia(query) {
  const matches = query.includes('prefers-reduced-motion: reduce')
    ? mediaState.reducedMotion
    : false;

  return {
    matches,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };
}

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn(createMatchMedia),
});

class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback;
  }

  observe(target) {
    this.callback(
      [
        {
          isIntersecting: true,
          intersectionRatio: 1,
          boundingClientRect: target.getBoundingClientRect(),
          intersectionRect: target.getBoundingClientRect(),
          rootBounds: null,
          target,
          time: Date.now(),
        },
      ],
      this,
    );
  }

  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.IntersectionObserver = MockIntersectionObserver;
globalThis.IntersectionObserver = MockIntersectionObserver;
window.ResizeObserver = MockResizeObserver;
globalThis.ResizeObserver = MockResizeObserver;

window.scrollTo = vi.fn();
window.HTMLElement.prototype.scrollIntoView = vi.fn();

beforeEach(() => {
  mediaState.reducedMotion = false;
  vi.clearAllMocks();
});
