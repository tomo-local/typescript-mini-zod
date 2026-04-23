import { ZodType, ZodError } from './core.js';

export class ZodString extends ZodType<string> {
  _parse(value: unknown): string {
    if (typeof value !== 'string') {
      throw new ZodError(`Expected string, received ${typeof value}`);
    }
    return value;
  }
}

export class ZodNumber extends ZodType<number> {
  _parse(value: unknown): number {
    if (typeof value !== 'number') {
      throw new ZodError(`Expected number, received ${typeof value}`);
    }
    return value;
  }
}

export class ZodBoolean extends ZodType<boolean> {
  _parse(value: unknown): boolean {
    if (typeof value !== 'boolean') {
      throw new ZodError(`Expected boolean, received ${typeof value}`);
    }
    return value;
  }
}

// z.string() のように呼べるファクトリ関数
export const z = {
  string: () => new ZodString(),
  number: () => new ZodNumber(),
  boolean: () => new ZodBoolean(),
};
