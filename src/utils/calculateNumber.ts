/**
 * calculateNumber.ts
 *
 * 生年月日からライフパスナンバーを計算する関数。
 *
 * 今回の計算ルール：
 * 1. 生年月日の数字をすべて足す
 * 2. 合計が2桁以上なら各桁を足し直す
 * 3. 1〜9、11、22、33になったら計算終了
 *
 * 11・22・33はマスターナンバーとして扱う。
 * ※数秘術の流派によって計算方法は異なる。
 */

// マスターナンバーを配列として定義する。
// as const は配列の内容を変更できない値として扱い、
// TypeScriptが11・22・33という具体的な値を認識できるようにする。
const masterNumbers = [11, 22, 33] as const;

/**
 * 数字を1桁ずつ足し合わせる関数。
 *
 * 例：
 * sumDigits(27) → 2 + 7 → 9
 * sumDigits(123) → 1 + 2 + 3 → 6
 *
 * number型の値を受け取り、number型を返す。
 */
function sumDigits(value: number): number {
  // 数値を文字列に変換する。
  // 例：27 → "27"
  const str = String(value);

  // split('')で文字列を1文字ずつ配列にする。
  // 例："27" → ["2", "7"]
  const digits = str.split("");

  // reduce()で配列の値を合計する。
  // Number(digit)で文字列を数値に変換する。
  // 0は合計の初期値。
  const total = digits.reduce((sum, digit) => sum + Number(digit), 0);

  // 計算した合計を返す。
  return total;
}

/**
 * 生年月日からライフパスナンバーを計算する。
 *
 * @param year 西暦（例：1980）
 * @param month 月（1〜12）
 * @param day 日（1〜31）
 * @returns ライフパスナンバー
 *
 * 例：
 * calculateNumber(1980, 5, 4) → 9
 */
export function calculateNumber(
  year: number,
  month: number,
  day: number,
): LifePathNumber {
  // ユーティリティ関数がフォーム以外から呼ばれても安全なように、
  // 整数かつ実在する日付であることを先に確認する。
  const date = new Date(year, month - 1, day)
  const isValidDate =
    Number.isInteger(year) &&
    Number.isInteger(month) &&
    Number.isInteger(day) &&
    year >= 1 &&
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day

  if (!isValidDate) {
    throw new RangeError('正しい生年月日を指定してください。')
  }

  /**
   * 生年月日を8桁の文字列に変換する。
   *
   * padStart()は、指定した桁数になるまで
   * 先頭に文字を補うメソッド。
   *
   * 例：
   * 5 → "05"
   * 4 → "04"
   *
   * 1980年5月4日なら、
   * "19800504" になる。
   */
  const birthDate =
    String(year).padStart(4, "0") +
    String(month).padStart(2, "0") +
    String(day).padStart(2, "0");

  /**
   * 生年月日の数字をすべて合計する。
   *
   * 例：
   * 19800504
   * → 1 + 9 + 8 + 0 + 0 + 5 + 0 + 4
   * → 27
   */
  let result = sumDigits(Number(birthDate));

  /**
   * whileは、条件がtrueの間、
   * 同じ処理を繰り返す構文。
   *
   * 今回は、
   * ・resultが10以上
   * ・resultが11、22、33ではない
   *
   * この両方を満たす間だけ計算する。
   */
  while (result > 9 && !masterNumbers.some((number) => number === result)) {
    // 2桁以上の数字を再び足し合わせる。
    // 例：27 → 9
    result = sumDigits(result);
  }

  // 最終的なライフパスナンバーを返す。
  // while終了時点では必ず1〜9・11・22・33のいずれかになる。
  return result as LifePathNumber;
}
import type { LifePathNumber } from '../types/numerology'

