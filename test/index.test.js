'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {
  calculateBMI,
  calculateMultipleBMI,
  calculateStandardWeight,
  getBMICategories,
} = require('../index');

test('170cm・65kg は 22.49 の普通体重（時刻は入らない）', () => {
  assert.deepEqual(calculateBMI(170, 65), {
    bmi: 22.49,
    category: '普通体重',
    height: 170,
    weight: 65,
  });
});

test('日本肥満学会の基準で6つに分ける（境目は「以上」で次の段）', () => {
  const cases = [
    [18.49, '低体重（やせ型）'],
    [18.5, '普通体重'],
    [24.99, '普通体重'],
    [25, '肥満（1度）'],
    [30, '肥満（2度）'],
    [35, '肥満（3度）'],
    [39.99, '肥満（3度）'],
    [40, '肥満（4度）'],
    [60, '肥満（4度）'],
  ];
  for (const [bmi, category] of cases) {
    // 身長 100cm なら、体重(kg) がそのまま BMI になる
    assert.equal(calculateBMI(100, bmi).category, category, String(bmi));
  }
});

test('判定はいつも空ではない', () => {
  for (const [h, w] of [[30, 700], [300, 1], [100, 1]]) {
    assert.notEqual(calculateBMI(h, w).category, '');
  }
});

test('数ではない値・無限・0以下・ありえない大きさは null', () => {
  const bad = [
    ['170', 65], [170, '65'], [NaN, 65], [Infinity, 65], [170, Infinity],
    [0, 65], [-170, 65], [170, 0], [1, 65], [29.9, 65], [300.1, 65],
    [170, 0.9], [170, 700.1], [undefined, 65], [null, 65],
  ];
  for (const [h, w] of bad) {
    assert.equal(calculateBMI(h, w), null, `${String(h)}, ${String(w)}`);
  }
});

test('まとめて計算: 正しくない行は error、正しい行は結果', () => {
  const results = calculateMultipleBMI([
    { height: 170, weight: 65 },
    { height: 170 },
    { height: -1, weight: 65 },
    null,
  ]);
  assert.equal(results[0].bmi, 22.49);
  assert.equal(results[1].error, '身長または体重が不正です');
  assert.equal(results[2].error, '身長または体重が不正です');
  assert.equal(results[3].error, '身長または体重が不正です');
  assert.throws(() => calculateMultipleBMI('x'), /配列/);
});

test('標準体重は BMI 22 の体重・正しくない身長は null', () => {
  assert.equal(calculateStandardWeight(170), 63.58);
  for (const h of ['170', NaN, Infinity, 0, 10, 400]) {
    assert.equal(calculateStandardWeight(h), null, String(h));
  }
});

test('段の一覧: 下限と上限（最後の上限は null）', () => {
  const list = getBMICategories();
  assert.equal(list.length, 6);
  assert.deepEqual(list[0], { minValue: null, maxValue: 18.5, category: '低体重（やせ型）' });
  assert.deepEqual(list[5], { minValue: 40, maxValue: null, category: '肥満（4度）' });
  list[0].category = '書き換え';
  assert.equal(getBMICategories()[0].category, '低体重（やせ型）');
});
