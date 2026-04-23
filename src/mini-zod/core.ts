export class ZodError extends Error {
  constructor(public message: string) {
    super(message);
    this.name = 'ZodError';
  }
}

export type SafeParseResult<T> =
  | { success: true; data: T }
  | { success: false; error: ZodError };

// スキーマの型: parse/safeParse を持つオブジェクト
// _type は phantom type として T を型レベルで保持する（実行時には存在しない）
export type ZodType<T> = {
  readonly _type: T;
  parse: (value: unknown) => T;
  safeParse: (value: unknown) => SafeParseResult<T>;
};

// スキーマオブジェクトを組み立てるファクトリ関数
// parseFn だけ渡せば parse/safeParse が自動でできあがる
export function createSchema<T>(parseFn: (value: unknown) => T): ZodType<T> {
  return {
    parse: parseFn,
    safeParse: (value) => {
      try {
        return { success: true, data: parseFn(value) };
      } catch (e) {
        if (e instanceof ZodError) return { success: false, error: e };
        throw e;
      }
    },
  } as ZodType<T>;
}
