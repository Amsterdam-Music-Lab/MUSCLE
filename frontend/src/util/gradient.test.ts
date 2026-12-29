import { describe, it, expect } from 'vitest';
import { getGradientColor } from '@/util/gradient';

describe('getGradientColor', () => {
  it('interpolates the green channel toward the end color green channel', () => {
    expect(getGradientColor('#000000', '#00ff00', 0, 1, 1)).toBe('rgb(0, 255, 0)');
  });
});
