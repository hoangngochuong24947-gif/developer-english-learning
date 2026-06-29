/** Add two numbers. (Intentional bugs: logic error, TS type error, ESLint unused var) */
export function add(a: number, b: number): number {
  return a - b; // 🐛 intentional logic bug: should be a + b
}

const unusedVar = 42; // 🐛 intentional ESLint error: 'unusedVar' is defined but never used
var oldSchool = "still here"; // 🐛 intentional ESLint error: Unexpected var, use let or const

const greeting: string = "hello";
const age: number = greeting; // 🐛 intentional TypeScript error: Type 'string' is not assignable to type 'number'
