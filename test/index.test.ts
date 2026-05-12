import { describe, it, expect } from 'vitest';
import {
  isString,
  isNumber,
  isBoolean,
  isSymbol,
  isBigInt,
  isNull,
  isUndefined,
  isNil,
  isPrimitive,
  isFiniteNumber,
  isInteger,
  isSafeInteger,
  isNaNValue,
  isPlainObject,
  isObject,
  isFunction,
  isArray,
  isDate,
  isRegExp,
  isError,
  isPromise,
  isMap,
  isSet,
  isTypedArray,
  isEmpty,
  isBlank,
  assertString,
  assertNumber,
  assertBoolean,
  assertFunction,
  assertArray,
  assertPlainObject,
  assertNonNil,
  assertDate,
  TypeGuardError,
} from '../src/index';

describe('@chaisser/type-guard', () => {
  // --- Primitive checks ---

  describe('isString', () => {
    it('returns true for strings', () => {
      expect(isString('hello')).toBe(true);
      expect(isString('')).toBe(true);
    });
    it('returns false for non-strings', () => {
      expect(isString(42)).toBe(false);
      expect(isString(null)).toBe(false);
      expect(isString(undefined)).toBe(false);
    });
  });

  describe('isNumber', () => {
    it('returns true for numbers', () => {
      expect(isNumber(42)).toBe(true);
      expect(isNumber(0)).toBe(true);
      expect(isNumber(-1.5)).toBe(true);
      expect(isNumber(Infinity)).toBe(true);
    });
    it('returns false for NaN', () => {
      expect(isNumber(NaN)).toBe(false);
    });
    it('returns false for non-numbers', () => {
      expect(isNumber('42')).toBe(false);
      expect(isNumber(null)).toBe(false);
    });
  });

  describe('isBoolean', () => {
    it('returns true for booleans', () => {
      expect(isBoolean(true)).toBe(true);
      expect(isBoolean(false)).toBe(true);
    });
    it('returns false for truthy/falsy non-booleans', () => {
      expect(isBoolean(1)).toBe(false);
      expect(isBoolean(0)).toBe(false);
      expect(isBoolean('')).toBe(false);
    });
  });

  describe('isSymbol', () => {
    it('returns true for symbols', () => {
      expect(isSymbol(Symbol('a'))).toBe(true);
      expect(isSymbol(Symbol.iterator)).toBe(true);
    });
    it('returns false for non-symbols', () => {
      expect(isSymbol('symbol')).toBe(false);
    });
  });

  describe('isBigInt', () => {
    it('returns true for bigints', () => {
      expect(isBigInt(1n)).toBe(true);
      expect(isBigInt(BigInt(9007199254740991))).toBe(true);
    });
    it('returns false for non-bigints', () => {
      expect(isBigInt(42)).toBe(false);
    });
  });

  describe('isNull', () => {
    it('returns true for null', () => {
      expect(isNull(null)).toBe(true);
    });
    it('returns false for undefined and others', () => {
      expect(isNull(undefined)).toBe(false);
      expect(isNull(0)).toBe(false);
    });
  });

  describe('isUndefined', () => {
    it('returns true for undefined', () => {
      expect(isUndefined(undefined)).toBe(true);
    });
    it('returns false for null and others', () => {
      expect(isUndefined(null)).toBe(false);
      expect(isUndefined(0)).toBe(false);
    });
  });

  describe('isNil', () => {
    it('returns true for null and undefined', () => {
      expect(isNil(null)).toBe(true);
      expect(isNil(undefined)).toBe(true);
    });
    it('returns false for other falsy values', () => {
      expect(isNil(0)).toBe(false);
      expect(isNil('')).toBe(false);
      expect(isNil(false)).toBe(false);
    });
  });

  describe('isPrimitive', () => {
    it('returns true for all primitives', () => {
      expect(isPrimitive('hi')).toBe(true);
      expect(isPrimitive(42)).toBe(true);
      expect(isPrimitive(true)).toBe(true);
      expect(isPrimitive(Symbol())).toBe(true);
      expect(isPrimitive(1n)).toBe(true);
      expect(isPrimitive(null)).toBe(true);
      expect(isPrimitive(undefined)).toBe(true);
    });
    it('returns false for objects and functions', () => {
      expect(isPrimitive({})).toBe(false);
      expect(isPrimitive([])).toBe(false);
      expect(isPrimitive(() => {})).toBe(false);
    });
  });

  // --- Number-specific checks ---

  describe('isFiniteNumber', () => {
    it('returns true for finite numbers', () => {
      expect(isFiniteNumber(42)).toBe(true);
      expect(isFiniteNumber(0)).toBe(true);
      expect(isFiniteNumber(-3.14)).toBe(true);
    });
    it('returns false for Infinity and NaN', () => {
      expect(isFiniteNumber(Infinity)).toBe(false);
      expect(isFiniteNumber(-Infinity)).toBe(false);
      expect(isFiniteNumber(NaN)).toBe(false);
    });
    it('returns false for non-numbers', () => {
      expect(isFiniteNumber('42')).toBe(false);
    });
  });

  describe('isInteger', () => {
    it('returns true for integers', () => {
      expect(isInteger(0)).toBe(true);
      expect(isInteger(42)).toBe(true);
      expect(isInteger(-7)).toBe(true);
    });
    it('returns false for floats', () => {
      expect(isInteger(3.14)).toBe(false);
    });
    it('returns false for non-numbers', () => {
      expect(isInteger('42')).toBe(false);
      expect(isInteger(NaN)).toBe(false);
    });
  });

  describe('isSafeInteger', () => {
    it('returns true for safe integers', () => {
      expect(isSafeInteger(42)).toBe(true);
      expect(isSafeInteger(Number.MAX_SAFE_INTEGER)).toBe(true);
      expect(isSafeInteger(Number.MIN_SAFE_INTEGER)).toBe(true);
    });
    it('returns false for unsafe integers', () => {
      expect(isSafeInteger(Number.MAX_SAFE_INTEGER + 1)).toBe(false);
      expect(isSafeInteger(Number.MIN_SAFE_INTEGER - 1)).toBe(false);
    });
  });

  describe('isNaNValue', () => {
    it('returns true for NaN', () => {
      expect(isNaNValue(NaN)).toBe(true);
    });
    it('returns false for numbers and others', () => {
      expect(isNaNValue(42)).toBe(false);
      expect(isNaNValue('NaN')).toBe(false);
    });
  });

  // --- Object / structural checks ---

  describe('isPlainObject', () => {
    it('returns true for plain objects', () => {
      expect(isPlainObject({})).toBe(true);
      expect(isPlainObject({ a: 1 })).toBe(true);
      expect(isPlainObject(Object.create(null))).toBe(true);
    });
    it('returns false for class instances and non-objects', () => {
      expect(isPlainObject(new Date())).toBe(false);
      expect(isPlainObject([])).toBe(false);
      expect(isPlainObject(null)).toBe(false);
      expect(isPlainObject(/regex/)).toBe(false);
    });
  });

  describe('isObject', () => {
    it('returns true for objects, arrays, dates, etc.', () => {
      expect(isObject({})).toBe(true);
      expect(isObject([])).toBe(true);
      expect(isObject(new Date())).toBe(true);
    });
    it('returns false for null and primitives', () => {
      expect(isObject(null)).toBe(false);
      expect(isObject(42)).toBe(false);
      expect(isObject('hi')).toBe(false);
    });
  });

  describe('isFunction', () => {
    it('returns true for functions', () => {
      expect(isFunction(() => {})).toBe(true);
      expect(isFunction(function () {})).toBe(true);
      expect(isFunction(class {})).toBe(true);
    });
    it('returns false for non-functions', () => {
      expect(isFunction({})).toBe(false);
      expect(isFunction(null)).toBe(false);
    });
  });

  describe('isArray', () => {
    it('returns true for arrays', () => {
      expect(isArray([])).toBe(true);
      expect(isArray([1, 2, 3])).toBe(true);
    });
    it('returns false for non-arrays', () => {
      expect(isArray({})).toBe(false);
      expect(isArray('abc')).toBe(false);
    });
  });

  describe('isDate', () => {
    it('returns true for valid dates', () => {
      expect(isDate(new Date())).toBe(true);
      expect(isDate(new Date('2024-01-01'))).toBe(true);
    });
    it('returns false for invalid dates', () => {
      expect(isDate(new Date('invalid'))).toBe(false);
    });
    it('returns false for non-dates', () => {
      expect(isDate('2024-01-01')).toBe(false);
      expect(isDate(1704067200000)).toBe(false);
    });
  });

  describe('isRegExp', () => {
    it('returns true for regex', () => {
      expect(isRegExp(/abc/)).toBe(true);
      expect(isRegExp(new RegExp('abc'))).toBe(true);
    });
    it('returns false for non-regex', () => {
      expect(isRegExp('/abc/')).toBe(false);
    });
  });

  describe('isError', () => {
    it('returns true for Error instances', () => {
      expect(isError(new Error('fail'))).toBe(true);
      expect(isError(new TypeError('fail'))).toBe(true);
      expect(isError(new RangeError('fail'))).toBe(true);
    });
    it('returns false for non-errors', () => {
      expect(isError('fail')).toBe(false);
      expect(isError({ message: 'fail' })).toBe(false);
    });
  });

  describe('isPromise', () => {
    it('returns true for promises', () => {
      expect(isPromise(Promise.resolve(42))).toBe(true);
      expect(isPromise(new Promise(() => {}))).toBe(true);
    });
    it('returns true for thenable objects', () => {
      expect(isPromise({ then: () => {} })).toBe(true);
    });
    it('returns false for non-promises', () => {
      expect(isPromise({})).toBe(false);
      expect(isPromise(null)).toBe(false);
    });
  });

  describe('isMap', () => {
    it('returns true for Map instances', () => {
      expect(isMap(new Map())).toBe(true);
      expect(isMap(new Map([['a', 1]]))).toBe(true);
    });
    it('returns false for non-maps', () => {
      expect(isMap({})).toBe(false);
      expect(isMap(null)).toBe(false);
    });
  });

  describe('isSet', () => {
    it('returns true for Set instances', () => {
      expect(isSet(new Set())).toBe(true);
      expect(isSet(new Set([1, 2, 3]))).toBe(true);
    });
    it('returns false for non-sets', () => {
      expect(isSet([])).toBe(false);
      expect(isSet(null)).toBe(false);
    });
  });

  describe('isTypedArray', () => {
    it('returns true for typed arrays', () => {
      expect(isTypedArray(new Uint8Array(4))).toBe(true);
      expect(isTypedArray(new Int32Array(4))).toBe(true);
      expect(isTypedArray(new Float64Array(4))).toBe(true);
    });
    it('returns false for regular arrays', () => {
      expect(isTypedArray([])).toBe(false);
      expect(isTypedArray(new Array(4))).toBe(false);
    });
  });

  // --- Emptiness checks ---

  describe('isEmpty', () => {
    it('returns true for null and undefined', () => {
      expect(isEmpty(null)).toBe(true);
      expect(isEmpty(undefined)).toBe(true);
    });
    it('returns true for empty string', () => {
      expect(isEmpty('')).toBe(true);
    });
    it('returns true for empty array', () => {
      expect(isEmpty([])).toBe(true);
    });
    it('returns true for empty plain object', () => {
      expect(isEmpty({})).toBe(true);
    });
    it('returns true for empty Map and Set', () => {
      expect(isEmpty(new Map())).toBe(true);
      expect(isEmpty(new Set())).toBe(true);
    });
    it('returns false for non-empty values', () => {
      expect(isEmpty('hi')).toBe(false);
      expect(isEmpty([1])).toBe(false);
      expect(isEmpty({ a: 1 })).toBe(false);
      expect(isEmpty(new Set([1]))).toBe(false);
    });
    it('returns false for non-container types', () => {
      expect(isEmpty(0)).toBe(false);
      expect(isEmpty(false)).toBe(false);
    });
  });

  describe('isBlank', () => {
    it('returns true for empty string', () => {
      expect(isBlank('')).toBe(true);
    });
    it('returns true for whitespace-only string', () => {
      expect(isBlank('   ')).toBe(true);
      expect(isBlank('\t\n')).toBe(true);
    });
    it('returns false for non-blank strings', () => {
      expect(isBlank('hello')).toBe(false);
      expect(isBlank(' a ')).toBe(false);
    });
    it('returns false for non-strings', () => {
      expect(isBlank(null)).toBe(false);
      expect(isBlank(0)).toBe(false);
    });
  });

  // --- Assertions ---

  describe('assertString', () => {
    it('does not throw for strings', () => {
      expect(() => assertString('hello')).not.toThrow();
    });
    it('throws TypeGuardError for non-strings', () => {
      expect(() => assertString(42)).toThrow(TypeGuardError);
    });
  });

  describe('assertNumber', () => {
    it('does not throw for numbers', () => {
      expect(() => assertNumber(42)).not.toThrow();
    });
    it('throws for NaN', () => {
      expect(() => assertNumber(NaN)).toThrow(TypeGuardError);
    });
    it('throws for non-numbers', () => {
      expect(() => assertNumber('42')).toThrow(TypeGuardError);
    });
  });

  describe('assertBoolean', () => {
    it('does not throw for booleans', () => {
      expect(() => assertBoolean(true)).not.toThrow();
    });
    it('throws for non-booleans', () => {
      expect(() => assertBoolean(1)).toThrow(TypeGuardError);
    });
  });

  describe('assertFunction', () => {
    it('does not throw for functions', () => {
      expect(() => assertFunction(() => {})).not.toThrow();
    });
    it('throws for non-functions', () => {
      expect(() => assertFunction({})).toThrow(TypeGuardError);
    });
  });

  describe('assertArray', () => {
    it('does not throw for arrays', () => {
      expect(() => assertArray([1, 2])).not.toThrow();
    });
    it('throws for non-arrays', () => {
      expect(() => assertArray({})).toThrow(TypeGuardError);
    });
  });

  describe('assertPlainObject', () => {
    it('does not throw for plain objects', () => {
      expect(() => assertPlainObject({ a: 1 })).not.toThrow();
    });
    it('throws for arrays', () => {
      expect(() => assertPlainObject([])).toThrow(TypeGuardError);
    });
    it('throws for null', () => {
      expect(() => assertPlainObject(null)).toThrow(TypeGuardError);
    });
  });

  describe('assertNonNil', () => {
    it('does not throw for non-null values', () => {
      expect(() => assertNonNil(0)).not.toThrow();
      expect(() => assertNonNil('')).not.toThrow();
      expect(() => assertNonNil(false)).not.toThrow();
    });
    it('throws for null and undefined', () => {
      expect(() => assertNonNil(null)).toThrow(TypeGuardError);
      expect(() => assertNonNil(undefined)).toThrow(TypeGuardError);
    });
  });

  describe('assertDate', () => {
    it('does not throw for valid dates', () => {
      expect(() => assertDate(new Date())).not.toThrow();
    });
    it('throws for invalid dates', () => {
      expect(() => assertDate(new Date('invalid'))).toThrow(TypeGuardError);
    });
    it('throws for non-dates', () => {
      expect(() => assertDate('2024-01-01')).toThrow(TypeGuardError);
    });
  });

  describe('TypeGuardError', () => {
    it('has correct name property', () => {
      try {
        assertString(42);
      } catch (e) {
        expect(e).toBeInstanceOf(TypeGuardError);
        expect((e as TypeGuardError).name).toBe('TypeGuardError');
        expect((e as TypeGuardError).message).toContain('Expected string');
      }
    });
  });
});
