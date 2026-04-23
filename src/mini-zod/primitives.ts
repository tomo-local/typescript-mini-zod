import { createSchema, ZodError } from './core.js';

export const z = {
  string: () =>
    createSchema<string>((value) => {
      if (typeof value !== 'string') {
        throw new ZodError(`Expected string, received ${typeof value}`);
      }
      return value;
    }),

  number: () =>
    createSchema<number>((value) => {
      if (typeof value !== 'number') {
        throw new ZodError(`Expected number, received ${typeof value}`);
      }
      return value;
    }),

  boolean: () =>
    createSchema<boolean>((value) => {
      if (typeof value !== 'boolean') {
        throw new ZodError(`Expected boolean, received ${typeof value}`);
      }
      return value;
    }),
};
