import type { CSSProperties } from '../types/css-properties.js';
import { applyCssValue } from './helper.js';
import type { ValueNormalizer } from './helper.js';
import { processAtomicProps } from './processor-atomic.js';
import { transpile } from './transpile.js';
import { transpileAtomic } from './transpile-atomic.js';

// Pass a value normalizer such as Lightning CSS here; hashing and output share it
export function createEngine(normalize: ValueNormalizer) {
  return {
    applyCssValue: (value: string | number, cssProp: string) =>
      applyCssValue(value, cssProp, normalize),
    processAtomicProps: (
      flatProps: CSSProperties,
      atomicMap: Map<string, string>,
      parentAtRule?: string,
    ) => processAtomicProps(flatProps, atomicMap, parentAtRule, normalize),
    transpile: (
      object: Record<string, CSSProperties>,
      base36Hash?: string,
      core?: string,
    ) => transpile(object, base36Hash, core, normalize),
    transpileAtomic: (
      property: string,
      value: string | number,
      hash: string,
      pseudo?: string,
    ) => transpileAtomic(property, value, hash, pseudo, normalize),
  };
}
