import { createSchema, ZodError, ZodType } from './core.js';

export const z = {
  // typeof value で string かどうか確認する
  // TypeScript の型チェックはコンパイル時にしか機能しないため、
  // 実行時に unknown な値を検証するにはこのような typeof チェックが必要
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

  // <T> は要素の型を表すジェネリクス（例: z.array(z.string()) なら T = string）
  // schema を受け取ることで、配列かどうかだけでなく各要素の型も検証できる
  array: <T>(schema: ZodType<T>) =>
    createSchema<T[]>((value) => {
      if (!Array.isArray(value)) {
        throw new ZodError(`Expected array, received ${typeof value}`);
      }
      // 各要素に対して schema.parse を実行する
      // エラー時は [0]: ... のようにインデックスを付けてどの要素が問題かを示す
      return value.map((item, i) => {
        try {
          return schema.parse(item);
        } catch (e) {
          if (e instanceof ZodError) throw new ZodError(`[${i}]: ${e.message}`);
          throw e;
        }
      });
    }),

  // T は shape の型（例: { name: ZodType<string>, age: ZodType<number> }）
  // T extends Record<string, ZodType<unknown>> で「各フィールドがスキーマであること」を制約している
  object: <T extends Record<string, ZodType<unknown>>>(shape: T) =>
    // Mapped Types で各フィールドの型を取り出す
    // { [K in keyof T]: T[K]['_type'] } は
    //   T = { name: ZodType<string>, age: ZodType<number> } のとき
    //   → { name: string, age: number } になる
    createSchema<{ [K in keyof T]: T[K]['_type'] }>((value) => {
      // typeof null === 'object' なので null を別途チェックする必要がある
      // 配列も typeof では 'object' になるため Array.isArray で弾く
      if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        throw new ZodError(`Expected object, received ${value === null ? 'null' : typeof value}`);
      }
      const result = {} as { [K in keyof T]: T[K]['_type'] };
      // shape の各フィールドに対して対応するスキーマで検証する
      // エラー時は "age: ..." のようにフィールド名を付けてどこが問題かを示す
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
