//// [tests/cases/compiler/customIntrinsics.ts] ////

//// [customIntrinsics.ts]
// Direct Intrinsic pass-through (1-arg = identity)
type DirectTest = Intrinsic<"hello">;

// --- Basic arithmetic ---

const mul = `(a, b) => a * b`;
type MulTest = Intrinsic<typeof mul, [3, 4]>;

const sub = `(a, b) => a - b`;
type SubTest = Intrinsic<typeof sub, [10, 3]>;

// Comparison
const gt = `(a, b) => a > b`;
type GtTrue = Intrinsic<typeof gt, [5, 3]>;
type GtFalse = Intrinsic<typeof gt, [1, 3]>;

// Unary
const neg = `(n) => -n`;
type NegTest = Intrinsic<typeof neg, [42]>;

// String operations
const upper = `(s) => s.toUpperCase()`;
type UpperTest = Intrinsic<typeof upper, ["hello"]>;

// Math
const sqrt = `(n) => Math.sqrt(n)`;
type SqrtTest = Intrinsic<typeof sqrt, [16]>;

const pow = `(a, b) => Math.pow(a, b)`;
type PowTest = Intrinsic<typeof pow, [2, 10]>;

// No args
const pi = `() => Math.PI`;
type PiTest = Intrinsic<typeof pi, []>;

// Error case - should be never
const throws = `() => { throw new Error("boom") }`;
type ThrowsTest = Intrinsic<typeof throws, []>;

// --- Generic type utilities ---

type MyAdd<A extends number, B extends number> = Intrinsic<"(a, b) => a + b", [A, B]>;
type MySub<A extends number, B extends number> = Intrinsic<"(a, b) => a - b", [A, B]>;
type MyMul<A extends number, B extends number> = Intrinsic<"(a, b) => a * b", [A, B]>;
type MyDiv<A extends number, B extends number> = Intrinsic<"(a, b) => a / b", [A, B]>;
type MyMod<A extends number, B extends number> = Intrinsic<"(a, b) => a % b", [A, B]>;
type MyNegate<N extends number> = Intrinsic<"(n) => -n", [N]>;
type MyAbs<N extends number> = Intrinsic<"(n) => Math.abs(n)", [N]>;

// Use them with concrete types
type T1 = MyAdd<10, 20>;
type T2 = MySub<100, 42>;
type T3 = MyMul<6, 7>;
type T4 = MyDiv<100, 4>;
type T5 = MyMod<17, 5>;
type T6 = MyNegate<99>;
type T7 = MyAbs<-50>;

// Chained generics: (10 + 20) * 3
type T8 = MyMul<MyAdd<10, 20>, 3>;

// Deeply nested: ((2 + 3) * 4) - 1
type T9 = MySub<MyMul<MyAdd<2, 3>, 4>, 1>;

// Generic comparison
type IsPositive<N extends number> = Intrinsic<"(n) => n > 0", [N]>;
type T10 = IsPositive<5>;
type T11 = IsPositive<-3>;
type T12 = IsPositive<0>;

// Generic string manipulation
type ToUpper<S extends string> = Intrinsic<"(s) => s.toUpperCase()", [S]>;
type ToLower<S extends string> = Intrinsic<"(s) => s.toLowerCase()", [S]>;
type StrLen<S extends string> = Intrinsic<"(s) => s.length", [S]>;

type T13 = ToUpper<"hello world">;
type T14 = ToLower<"SCREAMING">;
type T15 = StrLen<"twelve chars">;

// Conditional via ternary
type Clamp<N extends number, Lo extends number, Hi extends number> =
    Intrinsic<"(n, lo, hi) => Math.min(Math.max(n, lo), hi)", [N, Lo, Hi]>;
type T16 = Clamp<-5, 0, 100>;
type T17 = Clamp<50, 0, 100>;
type T18 = Clamp<999, 0, 100>;

// Generic used in a conditional context
type IsEven<N extends number> = Intrinsic<"(n) => n % 2 === 0", [N]>;
type FilterEven<N extends number> = N extends number ? (IsEven<N> extends true ? N : never) : never;
type T19 = FilterEven<2>;
type T20 = FilterEven<3>;
type T21 = FilterEven<4 | 7>;

// --- Object literal return types ---

// Simple object
const makeObj = `(name, age) => ({ name, age })`;
type ObjTest = Intrinsic<typeof makeObj, ["Alice", 30]>;

// Nested object
const nested = `() => ({ a: 1, b: { c: "hello", d: true } })`;
type NestedTest = Intrinsic<typeof nested, []>;

// Array/tuple return
const range = `(n) => Array.from({length: n}, (_, i) => i)`;
type RangeTest = Intrinsic<typeof range, [5]>;

// Object with computed keys
const makeRecord = `(key, value) => ({ [key]: value })`;
type RecordTest = Intrinsic<typeof makeRecord, ["status", "active"]>;

// String key transformation (snake_case to camelCase)
const snakeToCamel = `(s) => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase())`;
type CamelCase<S extends string> = Intrinsic<typeof snakeToCamel, [S]>;
type CamelTest1 = CamelCase<"user_first_name">;
type CamelTest2 = CamelCase<"get_all_items_by_id">;

// Direct generic test (not through conditional)
type IsEvenDirect3 = IsEven<3>;
type IsEvenDirect4 = IsEven<4>;

// --- Object argument support ---

// Pass object as argument, transform keys
const transformKeys = `(obj) => {
    const result = {};
    for (const key of Object.keys(obj)) {
        result[key.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] = obj[key];
    }
    return result;
}`;
type TransformTest = Intrinsic<typeof transformKeys, [{ user_name: "Alice", account_id: 42 }]>;
type TransformName = TransformTest["userName"];
type TransformId = TransformTest["accountId"];

// --- snake_case to camelCase on all object keys ---

type CamelCaseKeys<T extends Record<string, any>> = Intrinsic<typeof transformKeys, [T]>;

type CamelResponse = CamelCaseKeys<{
    user_id: 1,
    first_name: "John",
    last_name: "Doe",
    is_active: true,
    created_at: "2024-01-01",
}>;
type UserId = CamelResponse["userId"];
type FirstName = CamelResponse["firstName"];
type LastName = CamelResponse["lastName"];
type IsActive = CamelResponse["isActive"];
type CreatedAt = CamelResponse["createdAt"];


//// [customIntrinsics.js]
// --- Basic arithmetic ---
var mul = "(a, b) => a * b";
var sub = "(a, b) => a - b";
// Comparison
var gt = "(a, b) => a > b";
// Unary
var neg = "(n) => -n";
// String operations
var upper = "(s) => s.toUpperCase()";
// Math
var sqrt = "(n) => Math.sqrt(n)";
var pow = "(a, b) => Math.pow(a, b)";
// No args
var pi = "() => Math.PI";
// Error case - should be never
var throws = "() => { throw new Error(\"boom\") }";
// --- Object literal return types ---
// Simple object
var makeObj = "(name, age) => ({ name, age })";
// Nested object
var nested = "() => ({ a: 1, b: { c: \"hello\", d: true } })";
// Array/tuple return
var range = "(n) => Array.from({length: n}, (_, i) => i)";
// Object with computed keys
var makeRecord = "(key, value) => ({ [key]: value })";
// String key transformation (snake_case to camelCase)
var snakeToCamel = "(s) => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase())";
// --- Object argument support ---
// Pass object as argument, transform keys
var transformKeys = "(obj) => {\n    const result = {};\n    for (const key of Object.keys(obj)) {\n        result[key.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] = obj[key];\n    }\n    return result;\n}";
