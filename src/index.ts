import { z } from './mini-zod/primitives.js';

// --- array ---
const nums = z.array(z.number()).parse([1, 2, 3]);
console.log('array:', nums); // [1, 2, 3]

const result1 = z.array(z.string()).safeParse([1, 'hello']);
console.log('array error:', result1.success ? '' : result1.error.message); // [0]: Expected string...

// --- object ---
const UserSchema = z.object({
  name: z.string(),
  age: z.number(),
});

const user = UserSchema.parse({ name: 'Alice', age: 30 });
console.log('object:', user); // { name: 'Alice', age: 30 }

const result2 = UserSchema.safeParse({ name: 'Bob', age: 'old' });
console.log('object error:', result2.success ? '' : result2.error.message); // age: Expected number...

// null チェック
const result3 = z.object({ id: z.number() }).safeParse(null);
console.log('null error:', result3.success ? '' : result3.error.message); // Expected object, received null
