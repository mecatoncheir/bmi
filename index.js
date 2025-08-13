/**
 * @mecatoncheir/bmi
 * BMI（Body Mass Index）計算と評価ライブラリ
 */

// BMIの判定基準を配列で定義（小さい順）
const criteriaList = [
    {maxValue: 18.5, category: "低体重（やせ型）"},
    {maxValue: 25,   category: "普通体重"},
    {maxValue: 30,   category: "肥満（1度）"},
    {maxValue: 999,  category: "肥満（2度以上）"}
];

/**
 * BMI計算関数
 * @param {number} heightCm - 身長（cm）
 * @param {number} weightKg - 体重（kg）
 * @returns {Object|null} BMI計算結果、エラーの場合はnull
 */
function calculateBMI(heightCm, weightKg) {
    // 数値チェック
    if (isNaN(heightCm) || isNaN(weightKg) || heightCm <= 0 || weightKg <= 0) {
        return null;
    }
    
    // BMI = 体重 ÷ (身長メートルの2乗)を1行で計算
    const bmi = Math.round(weightKg / Math.pow(heightCm / 100, 2) * 100) / 100;
    
    // 判定基準配列から該当する判定を探す
    let category = "";
    for (let criteria of criteriaList) {
        if (bmi < criteria.maxValue) {
            category = criteria.category;
            break;
        }
    }
    
    // 結果を返す
    return {
        bmi: bmi,
        category: category,
        height: heightCm,
        weight: weightKg,
        timestamp: new Date().toISOString()
    };
}

/**
 * 複数のBMI値を一度に計算
 * @param {Array} dataArray - [{height: 170, weight: 65}, ...] の配列
 * @returns {Array} 計算結果の配列
 */
function calculateMultipleBMI(dataArray) {
    if (!Array.isArray(dataArray)) {
        throw new Error('引数は配列である必要があります');
    }
    
    return dataArray.map(data => {
        if (!data.height || !data.weight) {
            return { error: '身長または体重が不正です', data };
        }
        return calculateBMI(data.height, data.weight);
    });
}

/**
 * 標準体重を計算
 * @param {number} heightCm - 身長（cm）
 * @returns {number|null} 標準体重（kg）、エラーの場合はnull
 */
function calculateStandardWeight(heightCm) {
    if (isNaN(heightCm) || heightCm <= 0) {
        return null;
    }
    
    // 標準体重 = (身長m)² × 22
    const heightM = heightCm / 100;
    return Math.round(heightM * heightM * 22 * 100) / 100;
}

/**
 * BMIカテゴリの一覧を取得
 * @returns {Array} カテゴリ一覧
 */
function getBMICategories() {
    return criteriaList.map(criteria => ({
        maxValue: criteria.maxValue === 999 ? 'Infinity' : criteria.maxValue,
        category: criteria.category
    }));
}

// Node.js環境での使用のためexports
module.exports = {
    calculateBMI,
    calculateMultipleBMI,
    calculateStandardWeight,
    getBMICategories
};