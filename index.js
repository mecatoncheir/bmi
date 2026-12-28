'use strict';
/**
 * @mecatoncheir/bmi
 * BMI（Body Mass Index）の計算と、日本肥満学会の基準による判定
 */

// 判定の段（小さい順）。下限は「以上」、上限は「未満」
const CRITERIA = Object.freeze([
  Object.freeze({ minValue: null, maxValue: 18.5, category: '低体重（やせ型）' }),
  Object.freeze({ minValue: 18.5, maxValue: 25, category: '普通体重' }),
  Object.freeze({ minValue: 25, maxValue: 30, category: '肥満（1度）' }),
  Object.freeze({ minValue: 30, maxValue: 35, category: '肥満（2度）' }),
  Object.freeze({ minValue: 35, maxValue: 40, category: '肥満（3度）' }),
  Object.freeze({ minValue: 40, maxValue: null, category: '肥満（4度）' }),
]);

// 入力として受け付ける範囲（人の体としてありえない値は、入力の誤りとして null にする）
const HEIGHT_CM = Object.freeze({ min: 30, max: 300 });
const WEIGHT_KG = Object.freeze({ min: 1, max: 700 });

function inRange(value, range) {
  return typeof value === 'number' && Number.isFinite(value) &&
    value >= range.min && value <= range.max;
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

function categoryOf(bmi) {
  for (const one of CRITERIA) {
    if (one.maxValue === null || bmi < one.maxValue) return one.category;
  }
  // CRITERIA の最後は上限が無いので、ここには来ない
  throw new Error('判定の段が見つかりません');
}

/**
 * BMI を計算して判定する
 * @param {number} heightCm 身長（cm・30〜300）
 * @param {number} weightKg 体重（kg・1〜700）
 * @returns {{bmi: number, category: string, height: number, weight: number} | null}
 *   入力が正しくないときは null
 */
function calculateBMI(heightCm, weightKg) {
  if (!inRange(heightCm, HEIGHT_CM) || !inRange(weightKg, WEIGHT_KG)) return null;
  const heightM = heightCm / 100;
  const bmi = round2(weightKg / (heightM * heightM));
  return { bmi, category: categoryOf(bmi), height: heightCm, weight: weightKg };
}

/**
 * 複数の BMI をまとめて計算する
 * @param {Array<{height: number, weight: number}>} dataArray
 * @returns {Array} 1行ごとに、calculateBMI の結果か { error, data }
 */
function calculateMultipleBMI(dataArray) {
  if (!Array.isArray(dataArray)) {
    throw new TypeError('引数は配列である必要があります');
  }
  return dataArray.map((data) => {
    const result = data !== null && typeof data === 'object'
      ? calculateBMI(data.height, data.weight)
      : null;
    return result === null ? { error: '身長または体重が不正です', data } : result;
  });
}

/**
 * 標準体重（BMI 22 になる体重）を計算する
 * @param {number} heightCm 身長（cm・30〜300）
 * @returns {number | null} 標準体重（kg）。入力が正しくないときは null
 */
function calculateStandardWeight(heightCm) {
  if (!inRange(heightCm, HEIGHT_CM)) return null;
  const heightM = heightCm / 100;
  return round2(heightM * heightM * 22);
}

/**
 * 判定の段の一覧（写しを返す）
 * @returns {Array<{minValue: number | null, maxValue: number | null, category: string}>}
 */
function getBMICategories() {
  return CRITERIA.map((one) => ({ ...one }));
}

module.exports = {
  calculateBMI,
  calculateMultipleBMI,
  calculateStandardWeight,
  getBMICategories,
};
