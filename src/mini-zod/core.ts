// バリデーション失敗時のエラー
export class ZodError extends Error {
  constructor(public message: string) {
    super(message);
    this.name = 'ZodError';
  }
}

// safeParse の戻り値の型
export type SafeParseResult<T> =
  | { success: true; data: T }
  | { success: false; error: ZodError };

// すべてのスキーマの基底クラス
// T はこのスキーマが表す型（例: ZodString なら string）
export abstract class ZodType<T> {
  // phantom type: 実行時には存在しないが、型レベルで T を保持するためのフィールド
  // z.infer<typeof schema> はここから T を取り出す
  declare _type: T;

  // サブクラスで実装する: 値を検証して T を返す。失敗時は ZodError を throw する
  abstract _parse(value: unknown): T;

  // 失敗時に ZodError を throw する
  parse(value: unknown): T {
    return this._parse(value);
  }

  // 失敗時に throw せず { success, data/error } を返す
  safeParse(value: unknown): SafeParseResult<T> {
    try {
      const data = this._parse(value);
      return { success: true, data };
    } catch (e) {
      if (e instanceof ZodError) {
        return { success: false, error: e };
      }
      throw e;
    }
  }
}
