export interface BMIResult {
  /** BMI（小数第2位まで） */
  bmi: number;
  /** 日本肥満学会の基準による判定 */
  category: BMICategoryName;
  /** 身長（cm） */
  height: number;
  /** 体重（kg） */
  weight: number;
}

export type BMICategoryName =
  | '低体重（やせ型）'
  | '普通体重'
  | '肥満（1度）'
  | '肥満（2度）'
  | '肥満（3度）'
  | '肥満（4度）';

export interface BMICategory {
  /** 下限（以上）。一番下の段は null */
  minValue: number | null;
  /** 上限（未満）。一番上の段は null */
  maxValue: number | null;
  category: BMICategoryName;
}

export interface BMIInputError {
  error: '身長または体重が不正です';
  data: unknown;
}

/** 身長 30〜300cm・体重 1〜700kg の数でなければ null */
export function calculateBMI(heightCm: number, weightKg: number): BMIResult | null;

export function calculateMultipleBMI(
  dataArray: ReadonlyArray<{ height: number; weight: number }>,
): Array<BMIResult | BMIInputError>;

/** BMI 22 になる体重（kg）。身長 30〜300cm の数でなければ null */
export function calculateStandardWeight(heightCm: number): number | null;

export function getBMICategories(): BMICategory[];
