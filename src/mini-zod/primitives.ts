import { createSchema, ZodError, ZodType } from './core.js';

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

  array: <T>(schema: ZodType<T>) =>
    createSchema<T[]>((value) => {
      if (!Array.isArray(value)) {
        throw new ZodError(`Expected array, received ${typeof value}`);
      }
      return value.map((item, i) => {
        try {
          return schema.parse(item);
        } catch (e) {
          if (e instanceof ZodError) throw new ZodError(`[${i}]: ${e.message}`);
          throw e;
        }
      });
    }),

  object: <T extends Record<string, ZodType<unknown>>>(shape: T) =>
    createSchema<{ [K in keyof T]: T[K]['_type'] }>((value) => {
      if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        throw new ZodError(`Expected object, received ${value === null ? 'null' : typeof value}`);
      }
      const result = {} as { [K in keyof T]: T[K]['_type'] };
      for (const key in shape) {
        try {
          result[key] = shape[key].parse((value as Record<string, unknown>)[key]);
        } catch (e) {
          if (e instanceof ZodError) throw new ZodError(`${key}: ${e.message}`);
          throw e;
        }
      }
      return result;
    }),
};
