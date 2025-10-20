// @ts-check
/* eslint-disable */
import { test } from 'node:test';
import assert from 'assert/strict';
import * as funcs from '../index.js';

test('step1', () => {
  assert.equal(funcs.findLongestWord(['apple', 'banana', 'cherry']), 'banana');
  assert.equal(funcs.findLongestWord(['cat', 'dog', 'elephant']), 'elephant');
  assert.equal(funcs.findLongestWord(['sun', 'moon', 'stars']), 'stars');
});

test('step2', () => {
  assert.deepEqual(funcs.removeFalsyValues([1, false, 2, null, 3, 0, 4, "", 5, undefined, 6, NaN]), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(funcs.removeFalsyValues(['apple', false, 'banana', null, 'cherry', 0]), ['apple', 'banana', 'cherry']);
  assert.deepEqual(funcs.removeFalsyValues([7, false, 9, 0, 11, null, 13, "", 15, undefined]), [7, 9, 11, 13, 15]);
});

test('step3', () => {
  assert.deepEqual(funcs.findCommonElements([1, 2, 3, 4], [3, 4, 5, 6]), [3, 4]);
  assert.deepEqual(funcs.findCommonElements(['apple', 'banana', 'cherry'], ['date', 'banana']), ['banana']);
  assert.deepEqual(funcs.findCommonElements([], [7, 8, 9]), []);
});

test('step4', () => {
  assert.deepEqual(funcs.findMissingNumbers(1, 10, [1, 2, 4, 5, 7, 9, 10]), [3, 6, 8]);
  assert.deepEqual(funcs.findMissingNumbers(10, 20, [10, 12, 14, 16, 18, 20]), [11, 13, 15, 17, 19]);
  assert.deepEqual(funcs.findMissingNumbers(1, 5, [1, 2, 3, 4, 5]), []);
});

test('step5', () => {
  assert.deepEqual(funcs.findLargestEvenElement([[-1, -2, -3], [1, 2, 3], [4, 5, 6], [7, 8, 9]]), 8);
  assert.deepEqual(funcs.findLargestEvenElement([[10, 20, 30], [15, 25], [5, 50, 500]]), 500);
  assert.deepEqual(funcs.findLargestEvenElement([]), []);
});
