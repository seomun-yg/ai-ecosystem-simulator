import test from 'node:test';
import assert from 'node:assert/strict';
import { getLevelIndex, getVariableStatus } from '../src/utils/environmentStatus.js';

test('단계 경계값을 올바르게 분류한다', () => {
  const cases = [[0, 0], [20, 0], [21, 1], [40, 1], [41, 2], [60, 2], [61, 3], [80, 3], [81, 4], [100, 4]];
  cases.forEach(([value, expected]) => assert.equal(getLevelIndex(value), expected));
});

test('압력 변수는 높은 값이 위험 상태로 표현된다', () => {
  assert.equal(getVariableStatus('fragmentation', 100).tone, 'danger');
  assert.equal(getVariableStatus('pollution', 0).tone, 'good');
});

test('복원 노력은 높은 값이 긍정 상태로 표현된다', () => {
  assert.equal(getVariableStatus('restoration', 100).tone, 'good');
  assert.equal(getVariableStatus('restoration', 0).tone, 'danger');
});
