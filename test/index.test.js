const { 
    calculateBMI, 
    calculateMultipleBMI, 
    calculateStandardWeight, 
    getBMICategories 
} = require('../index');

describe('BMI Calculator', () => {
    describe('calculateBMI', () => {
        test('正常なBMI計算', () => {
            const result = calculateBMI(170, 65);
            
            expect(result).not.toBeNull();
            expect(result.bmi).toBeCloseTo(22.49, 2);
            expect(result.category).toBe('普通体重');
            expect(result.height).toBe(170);
            expect(result.weight).toBe(65);
            expect(result.timestamp).toBeDefined();
        });
        
        test('低体重の判定', () => {
            const result = calculateBMI(170, 50);
            expect(result.category).toBe('低体重（やせ型）');
            expect(result.bmi).toBeLessThan(18.5);
        });
        
        test('肥満1度の判定', () => {
            const result = calculateBMI(170, 75);
            expect(result.category).toBe('肥満（1度）');
            expect(result.bmi).toBeGreaterThanOrEqual(25);
            expect(result.bmi).toBeLessThan(30);
        });
        
        test('肥満2度以上の判定', () => {
            const result = calculateBMI(170, 90);
            expect(result.category).toBe('肥満（2度以上）');
            expect(result.bmi).toBeGreaterThanOrEqual(30);
        });
        
        test('無効な入力でnullを返す', () => {
            expect(calculateBMI(0, 65)).toBeNull();
            expect(calculateBMI(170, 0)).toBeNull();
            expect(calculateBMI(-170, 65)).toBeNull();
            expect(calculateBMI(170, -65)).toBeNull();
            expect(calculateBMI('abc', 65)).toBeNull();
            expect(calculateBMI(170, 'xyz')).toBeNull();
        });
    });
    
    describe('calculateMultipleBMI', () => {
        test('複数データの正常処理', () => {
            const data = [
                { height: 170, weight: 65 },
                { height: 160, weight: 50 },
                { height: 180, weight: 80 }
            ];
            
            const results = calculateMultipleBMI(data);
            
            expect(results).toHaveLength(3);
            expect(results[0].bmi).toBeCloseTo(22.49, 2);
            expect(results[1].bmi).toBeCloseTo(19.53, 2);
            expect(results[2].bmi).toBeCloseTo(24.69, 2);
        });
        
        test('不正なデータを含む場合', () => {
            const data = [
                { height: 170, weight: 65 },
                { height: null, weight: 50 },
                { height: 180 } // weightが欠落
            ];
            
            const results = calculateMultipleBMI(data);
            
            expect(results).toHaveLength(3);
            expect(results[0].bmi).toBeDefined();
            expect(results[1].error).toBeDefined();
            expect(results[2].error).toBeDefined();
        });
        
        test('配列以外を渡すとエラー', () => {
            expect(() => calculateMultipleBMI('not an array')).toThrow();
            expect(() => calculateMultipleBMI(123)).toThrow();
        });
    });
    
    describe('calculateStandardWeight', () => {
        test('標準体重の正常計算', () => {
            const weight = calculateStandardWeight(170);
            expect(weight).toBeCloseTo(63.58, 2);
        });
        
        test('無効な身長でnullを返す', () => {
            expect(calculateStandardWeight(0)).toBeNull();
            expect(calculateStandardWeight(-170)).toBeNull();
            expect(calculateStandardWeight('abc')).toBeNull();
        });
    });
    
    describe('getBMICategories', () => {
        test('カテゴリ一覧の取得', () => {
            const categories = getBMICategories();
            
            expect(categories).toHaveLength(4);
            expect(categories[0].category).toBe('低体重（やせ型）');
            expect(categories[1].category).toBe('普通体重');
            expect(categories[2].category).toBe('肥満（1度）');
            expect(categories[3].category).toBe('肥満（2度以上）');
        });
    });
});