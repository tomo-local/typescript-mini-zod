import { z } from './mini-zod/primitives.js';

// --- parse: 成功 ---
const name = z.string().parse('Alice');
console.log('name:', name); // "Alice"

const age = z.number().parse(30);
console.log('age:', age); // 30

// --- parse: 失敗（ZodError を throw）---
try {
  z.string().parse(123);
} catch (e) {
  console.log('parse error:', (e as Error).message); // "Expected string, received number"
}

// --- safeParse: 成功 ---
const result1 = z.string().safeParse('hello');
if (result1.success) {
  console.log('safeParse success:', result1.data); // "hello"
}

// --- safeParse: 失敗（throw しない）---
const result2 = z.number().safeParse('not a number');
if (!result2.success) {
  console.log('safeParse error:', result2.error.message); // "Expected number, received string"
}
