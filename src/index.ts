// Primitive checks

/**
 * Checks if a value is a string
 */
export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

/**
 * Checks if a value is a number (excludes NaN)
 */
export function isNumber(value: unknown): value is number {
  return typeof value === 'number' && !Number.isNaN(value);
}

/**
 * Checks if a value is a boolean
 */
export function isBoolean(value: unknown): value is boolean {
  return typeof value === 'boolean';
}

/**
 * Checks if a value is a symbol
 */
export function isSymbol(value: unknown): value is symbol {
  return typeof value === 'symbol';
}

/**
 * Checks if a value is a bigint
 */
export function isBigInt(value: unknown): value is bigint {
  return typeof value === 'bigint';
}

/**
 * Checks if a value is null
 */
export function isNull(value: unknown): value is null {
  return value === null;
}

/**
 * Checks if a value is undefined
 */
export function isUndefined(value: unknown): value is undefined {
  return value === undefined;
}

/**
 * Checks if a value is null or undefined
 */
export function isNil(value: unknown): value is null | undefined {
  return value == null;
}

/**
 * Checks if a value is a primitive (string, number, boolean, symbol, bigint, null, undefined)
 */
export function isPrimitive(value: unknown): value is string | number | boolean | symbol | bigint | null | undefined {
  return value == null || (typeof value !== 'object' && typeof value !== 'function');
}

// Number-specific checks

/**
 * Checks if a value is a finite number (excludes NaN and Infinity)
 */
export function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Checks if a value is an integer (excludes NaN and Infinity)
 */
export function isInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value);
}

/**
 * Checks if a value is a safe integer
 */
export function isSafeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value);
}

/**
 * Checks if a value is NaN
 */
export function isNaNValue(value: unknown): boolean {
  return typeof value === 'number' && Number.isNaN(value);
}

// Object / structural checks

/**
 * Checks if a value is a plain object (created by `{}`, `new Object()`, or `Object.create(null)`)
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value == null || typeof value !== 'object') return false;
  const proto = Object.getPrototypeOf(value);
  return proto === null || proto === Object.prototype;
}

/**
 * Checks if a value is an object (excludes null)
 */
export function isObject(value: unknown): value is Record<string | number | symbol, unknown> {
  return value != null && typeof value === 'object';
}

/**
 * Checks if a value is a function
 */
export function isFunction(value: unknown): value is (...args: unknown[]) => unknown {
  return typeof value === 'function';
}

/**
 * Checks if a value is an Array
 */
export function isArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

/**
 * Checks if a value is a Date instance with a valid time value
 */
export function isDate(value: unknown): value is Date {
  return value instanceof Date && !Number.isNaN(value.getTime());
}

/**
 * Checks if a value is a RegExp
 */
export function isRegExp(value: unknown): value is RegExp {
  return value instanceof RegExp;
}

/**
 * Checks if a value is an Error instance
 */
export function isError(value: unknown): value is Error {
  return value instanceof Error;
}

/**
 * Checks if a value is a Promise-like object (has a `then` method)
 */
export function isPromise<T = unknown>(value: unknown): value is Promise<T> {
  return (
    value != null &&
    (typeof value === 'object' || typeof value === 'function') &&
    typeof (value as Record<string, unknown>).then === 'function'
  );
}

/**
 * Checks if a value is a Map
 */
export function isMap<K = unknown, V = unknown>(value: unknown): value is Map<K, V> {
  return value instanceof Map;
}

/**
 * Checks if a value is a Set
 */
export function isSet<T = unknown>(value: unknown): value is Set<T> {
  return value instanceof Set;
}

/**
 * Checks if a value is a typed array (Int8Array, Uint8Array, Float32Array, etc.)
 */
export function isTypedArray(value: unknown): boolean {
  return (
    value instanceof Int8Array ||
    value instanceof Uint8Array ||
    value instanceof Uint8ClampedArray ||
    value instanceof Int16Array ||
    value instanceof Uint16Array ||
    value instanceof Int32Array ||
    value instanceof Uint32Array ||
    value instanceof Float32Array ||
    value instanceof Float64Array ||
    value instanceof BigInt64Array ||
    value instanceof BigUint64Array
  );
}

// Emptiness check

/**
 * Checks if a value is empty. Works for:
 * - `null` / `undefined` → true
 * - empty string `""` → true
 * - empty array `[]` → true
 * - empty object `{}` → true
 * - empty Map / Set → true
 * - whitespace-only string → false (use `isBlank` for that)
 */
export function isEmpty(value: unknown): boolean {
  if (value == null) return true;
  if (typeof value === 'string') return value.length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (value instanceof Map || value instanceof Set) return value.size === 0;
  if (isPlainObject(value)) return Object.keys(value).length === 0;
  return false;
}

/**
 * Checks if a value is a blank string (empty or whitespace-only). Non-strings return false.
 */
export function isBlank(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length === 0;
}

// Assertion helpers

export class TypeGuardError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TypeGuardError';
  }
}

function assertImpl(value: unknown, guard: (v: unknown) => boolean, label: string): asserts value {
  if (!guard(value)) {
    throw new TypeGuardError(`Expected ${label}, got ${typeof value}`);
  }
}

/**
 * Asserts that a value is a string, throws TypeGuardError otherwise
 */
export function assertString(value: unknown): asserts value is string {
  assertImpl(value, isString, 'string');
}

/**
 * Asserts that a value is a number (not NaN), throws TypeGuardError otherwise
 */
export function assertNumber(value: unknown): asserts value is number {
  assertImpl(value, isNumber, 'number');
}

/**
 * Asserts that a value is a boolean, throws TypeGuardError otherwise
 */
export function assertBoolean(value: unknown): asserts value is boolean {
  assertImpl(value, isBoolean, 'boolean');
}

/**
 * Asserts that a value is a function, throws TypeGuardError otherwise
 */
export function assertFunction(value: unknown): asserts value is (...args: unknown[]) => unknown {
  assertImpl(value, isFunction, 'function');
}

/**
 * Asserts that a value is an array, throws TypeGuardError otherwise
 */
export function assertArray(value: unknown): asserts value is unknown[] {
  assertImpl(value, isArray, 'array');
}

/**
 * Asserts that a value is a plain object, throws TypeGuardError otherwise
 */
export function assertPlainObject(value: unknown): asserts value is Record<string, unknown> {
  assertImpl(value, isPlainObject, 'plain object');
}

/**
 * Asserts that a value is neither null nor undefined, throws TypeGuardError otherwise
 */
export function assertNonNil(value: unknown): asserts value is NonNullable<unknown> {
  assertImpl(value, (v) => v != null, 'non-null');
}

/**
 * Asserts that a value is a Date with valid time, throws TypeGuardError otherwise
 */
export function assertDate(value: unknown): asserts value is Date {
  assertImpl(value, isDate, 'valid Date');
}
