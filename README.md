# typescript-mini-zod

[Zod](https://github.com/colinhacks/zod) の核となる仕組みを最小限のコードで再実装した学習用プロジェクトです。

[zenn](https://zenn.dev/tomo_local/articles/typescript-mini-zod)

## 概要

実行時の値の検証と、スキーマからの型推論を、関数でスキーマを組み立てる形で実現しています。

### 提供する API

| API | 説明 |
|-----|------|
| `z.string()` / `z.number()` / `z.boolean()` | プリミティブのスキーマ |
| `z.array(schema)` | 各要素を `schema` で検証する配列のスキーマ |
| `z.object(shape)` | 各フィールドをスキーマで検証するオブジェクトのスキーマ |
| `schema.parse(value)` | 検証して値を返す。失敗すると `ZodError` を投げる |
| `schema.safeParse(value)` | 例外を投げず、`{ success, data }` か `{ success, error }` を返す |

## 使い方

```ts
import { z } from './mini-zod/primitives.js';

const UserSchema = z.object({
  name: z.string(),
  age: z.number(),
});

const user = UserSchema.parse({ name: 'Alice', age: 30 });
// user の型は { name: string; age: number }

const result = UserSchema.safeParse({ name: 'Bob', age: 'old' });
if (!result.success) {
  console.log(result.error.message); // age: Expected number...
}
```

## セットアップ

```bash
npm install
npm start
```

## スクリプト

| コマンド | 説明 |
|----------|------|
| `npm start` | `src/index.ts` を実行 |
| `npm run dev` | 変更を監視しながら `src/index.ts` を実行 |

## 技術スタック

- TypeScript
- tsx
