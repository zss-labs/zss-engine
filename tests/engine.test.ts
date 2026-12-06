import { createEngine, genBase36Hash } from '../src/index';

const engine = createEngine((property, value) =>
  property === 'color' && value === '#ff0000' ? 'red' : undefined,
);

describe('createEngine', () => {
  test('normalizes CSS values and preserves the default numeric formatting', () => {
    expect(engine.applyCssValue('#ff0000', 'color')).toBe('red');
    expect(engine.applyCssValue(8, 'width')).toBe('8px');
  });

  test('uses the normalized value for atomic hashing and CSS inside an at-rule', () => {
    const atRule = '@media (min-width: 768px)';
    const atomicMap = new Map<string, string>();
    const hash = genBase36Hash({ [atRule]: { color: 'red' } }, 1, 8);

    engine.processAtomicProps({ color: '#ff0000' }, atomicMap, atRule);

    expect([...atomicMap]).toEqual([
      [hash, `${atRule} { .${hash} { color: red; } }\n`],
    ]);
  });

  test('normalizes values in the transpiled stylesheet', () => {
    const { styleSheet } = engine.transpile({ button: { color: '#ff0000' } });

    expect(styleSheet).toContain('color: red;');
  });

  test('normalizes atomic CSS values with a pseudo selector', () => {
    expect(engine.transpileAtomic('color', '#ff0000', 'abc123', ':hover')).toBe(
      '.abc123:hover { color: red; }',
    );
  });
});
