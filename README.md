# @mecatoncheir/bmi

BMI（Body Mass Index）を計算し、日本肥満学会の基準で判定する JavaScript ライブラリです。

- 日本肥満学会の基準による6つの判定（低体重〜肥満4度）
- 複数のデータをまとめて計算
- 標準体重（BMI 22）の計算
- 型定義つき（TypeScript）
- 依存なし・Node 18 以上

> 健康管理や教育のための計算です。診断の代わりにはなりません。判定は BMI だけによるもので、肥満症かどうかは医師が判断します。

## インストール

```bash
npm install @mecatoncheir/bmi
```

## 使い方

```javascript
const { calculateBMI } = require('@mecatoncheir/bmi');

calculateBMI(170, 65);
// { bmi: 22.49, category: '普通体重', height: 170, weight: 65 }
```

## 判定の基準

| BMI | 判定 |
|---|---|
| 18.5 未満 | 低体重（やせ型） |
| 18.5 以上 25 未満 | 普通体重 |
| 25 以上 30 未満 | 肥満（1度） |
| 30 以上 35 未満 | 肥満（2度） |
| 35 以上 40 未満 | 肥満（3度） |
| 40 以上 | 肥満（4度） |

判定には、小数第2位に丸めた BMI を使います（表示される値と判定がそろいます）。

## API

### `calculateBMI(heightCm, weightKg)`

- `heightCm`: 身長（cm）。30〜300 の数
- `weightKg`: 体重（kg）。1〜700 の数
- 戻り値: `{ bmi, category, height, weight }`。入力が正しくないときは `null`

数ではない値（`"170"` のような文字も）・`NaN`・`Infinity`・範囲の外の値は、入力の誤りとして `null` を返します。

```javascript
const result = calculateBMI(0, 65);
if (result === null) {
  console.log('身長か体重の入力が正しくありません');
}
```

### `calculateMultipleBMI(dataArray)`

`[{ height, weight }, ...]` をまとめて計算します。正しくない行は `{ error: '身長または体重が不正です', data }` になります。配列でないときは `TypeError` を投げます。

```javascript
const { calculateMultipleBMI } = require('@mecatoncheir/bmi');

calculateMultipleBMI([
  { height: 170, weight: 65 },
  { height: 160 },
]);
// [ { bmi: 22.49, ... }, { error: '身長または体重が不正です', data: { height: 160 } } ]
```

### `calculateStandardWeight(heightCm)`

BMI が 22 になる体重（kg）を返します。身長が正しくないときは `null` です。

```javascript
calculateStandardWeight(170); // 63.58
```

### `getBMICategories()`

判定の段の一覧を返します。`{ minValue, maxValue, category }` の配列で、下限は「以上」、上限は「未満」です。一番下の段の下限と、一番上の段の上限は `null` です。

## 1.0.0 からの変更

結果が変わる変更があります（判定の段・`timestamp` を外した・入力の確かめ）。くわしくは [CHANGELOG.md](CHANGELOG.md) を見てください。

## ライセンス

MIT

## 問い合わせ

GitHub Issues: https://github.com/mecatoncheir/bmi/issues
