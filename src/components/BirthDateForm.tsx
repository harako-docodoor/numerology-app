
/**
 * BirthDateForm.tsx
 *
 * 生年月日の入力フォームを表示するコンポーネント。
 *
 * 今回学ぶこと：
 * 1. useStateによる状態管理
 * 2. 配列からの選択肢生成
 * 3. onChangeによる入力値の更新
 * 4. 年・月に応じた日数の計算
 * 5. onSubmitによるフォーム送信処理
 */

// ReactからuseStateというHookを読み込む。
// useStateは、入力値など画面上で変化するデータを管理する仕組み。
import { useState } from 'react'

// 生年月日からライフパスナンバーを求める処理は、
// 表示を担当するコンポーネントから分離してutilsに置いている。
// こうすることで、将来の診断結果ページなどからも同じ計算処理を再利用できる。
import { calculateNumber } from '../utils/calculateNumber'

// フォーム送信イベントの型だけを読み込む。
// typeを付けると、実行時には不要な型情報として扱われる。
import type { SubmitEvent } from 'react'
import type { Diagnosis } from '../types/numerology'

// 現在年はコンポーネントの描画中に毎回計算する必要がないため、
// ファイルの読み込み時に一度だけ取得する。
// Reactのレンダー処理を入力に対して純粋に保ち、Oxlintの警告も防げる。
const currentYear = new Date().getFullYear()

/**
 * 生年月日入力フォーム
 *
 * exportを付けることで、App.tsxなどの別ファイルから
 * import { BirthDateForm } で読み込める。
 */
type BirthDateFormProps = {
  // 計算が終わったとき、親コンポーネントへ結果を渡す関数。
  onDiagnose: (diagnosis: Diagnosis) => void
}

export function BirthDateForm({ onDiagnose }: BirthDateFormProps) {

  /**
   * useStateで入力値を管理
   *
   * useState(初期値) は、
   * 現在の値と、その値を変更する関数を返す。
   *
   * const [値, 更新関数] = useState(初期値)
   *
   * 更新関数を呼ぶと、Reactが画面を再描画する。
   */

  // 年の初期値は1990年。
  // year：現在選択されている年
  // setYear：年を変更する関数
  const [year, setYear] = useState(1990)

  // 月の初期値は6月。
  const [month, setMonth] = useState(6)

  // 日の初期値は18日。
  const [day, setDay] = useState(18)


  /**
   * 年の選択肢を生成
   */

  /**
   * Array.from()で1900年から現在の年までの配列を作る。
   *
   * length：配列の要素数
   * index：0から始まる配列の番号
   *
   * currentYear - index とすることで、
   * 新しい年から古い年の順番に並べる。
   *
   * 例：
   * [2026, 2025, 2024, ... 1900]
   */
  const years = Array.from(
    { length: currentYear - 1900 + 1 },
    (_, index) => currentYear - index
  )


  /**
   * 月の選択肢を生成
   *
   * 12個の要素を持つ配列を作成する。
   * indexは0から始まるため、+1する。
   *
   * 結果：
   * [1, 2, 3, ... 12]
   */
  const months = Array.from(
    { length: 12 },
    (_, index) => index + 1
  )


  /**
   * 日の選択肢を生成
   *
   * JavaScriptのDateは、日付に0を指定すると
   * 前月の最終日を取得できる。
   *
   * 例：
   * new Date(2026, 2, 0)
   * → 2026年2月28日
   *
   * 例：
   * new Date(2028, 2, 0)
   * → 2028年2月29日
   *
   * 注意：
   * Dateの月指定は0始まり。
   * 今回は「翌月の0日」を利用するため、
   * monthをそのまま渡している。
   */

  // 選択した年月の最終日を取得。
  const lastDay = new Date(year, month, 0).getDate()

  // 1日から最終日までの配列を作成。
  const days = Array.from(
    { length: lastDay },
    (_, index) => index + 1
  )


  /**
   * 年を変更する処理
   *
   * e.target.valueはselectで選択された値。
   * HTMLのvalueは文字列なのでNumber()で数値に変換する。
   */
  function handleYearChange(
    e: React.ChangeEvent<HTMLSelectElement>
  ) {
    const newYear = Number(e.target.value)

    // 選択した年をReactのStateに保存。
    setYear(newYear)

    // 年が変わることで2月29日が存在しなくなる
    // 場合があるため、日付を調整する。
    const maxDay = new Date(newYear, month, 0).getDate()

    // 現在の日がその月の最終日を超えていたら、
    // 最終日に変更する。
    if (day > maxDay) {
      setDay(maxDay)
    }
  }


  /**
   * 月を変更する処理
   */
  function handleMonthChange(
    e: React.ChangeEvent<HTMLSelectElement>
  ) {
    const newMonth = Number(e.target.value)

    // 選択した月を保存。
    setMonth(newMonth)

    // 月によって日数が違うので最終日を計算。
    const maxDay = new Date(year, newMonth, 0).getDate()

    // 例えば31日を選択中に4月へ変更した場合、
    // 4月30日に修正する。
    if (day > maxDay) {
      setDay(maxDay)
    }
  }


  /**
 * フォームの送信処理
 *
 * SubmitEvent<HTMLFormElement> は
 * form要素で発生した送信イベントの型。
 */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // formの標準動作ではページが再読み込みされるため、それを止める。
    // ReactのState（year・month・day）を保持したまま処理を続けられる。
    event.preventDefault()

    // 現在selectで選択されている年月日を計算関数へ渡す。
    // calculateNumberの戻り値はnumber型なので、lifePathNumberもnumber型になる。
    // calculateNumberの戻り値はLifePathNumber型なので、
    // 1〜9・11・22・33以外の値は結果データへ入り込まない。
    const lifePathNumber = calculateNumber(year, month, day)

    const diagnosis = {
      year,
      month,
      day,
      lifePathNumber,
    }

    // 学習・確認用としてConsoleにも同じ結果を残す。
    console.log('ライフパスナンバーの計算結果:', diagnosis)

    // 親のAppへ結果を渡す。App側のStateが変わると結果画面が表示される。
    onDiagnose(diagnosis)
  }

  /**
   * JSXで画面を表示
   *
   * JSXはJavaScript/TypeScript内に
   * HTMLに似た構文を書ける仕組み。
   *
   * classではなくclassNameを使う。
   *
   * { } の中にはJavaScriptの式を書ける。
   */
  return (
    <section
      className="birth-form"
      id="diagnosis-form"
      aria-labelledby="form-title"
    >
      {/* フォームの見出し */}
      <h2 id="form-title">
        あなたの数字を、見つける。
      </h2>

      {/* フォームの説明文 */}
      <p>
        生年月日を入力するだけ。
        <br />
        登録不要で、すぐに診断できます。
      </p>

      {/* 装飾用の区切り線 */}
      <div className="divider" />

      {/*
        onSubmitにhandleSubmit関数を渡す。
        診断ボタンが押されると実行される。
      */}
      <form onSubmit={handleSubmit}>

        {/* 関連する入力項目をまとめる */}
        <fieldset>
          <legend>生年月日</legend>

          <div className="date-selects">

            {/* 年の選択フォーム */}
            <label>
              <span className="sr-only">年</span>

              {/*
                valueにyearを指定すると、
                ReactのStateと選択値が同期する。

                これを制御コンポーネントと呼ぶ。
              */}
              <select
                value={year}
                onChange={handleYearChange}
              >
                {/*
                  map()で配列の各要素をoptionに変換。

                  keyはReactが各要素を識別するために必要。
                */}
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>

              <i>年⌄</i>
            </label>

            {/* 月の選択フォーム */}
            <label>
              <span className="sr-only">月</span>

              <select
                value={month}
                onChange={handleMonthChange}
              >
                {months.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              <i>月⌄</i>
            </label>

            {/* 日の選択フォーム */}
            <label>
              <span className="sr-only">日</span>

              <select
                value={day}
                onChange={(e) => {
                  // 選択した文字列を数値に変換して保存。
                  setDay(Number(e.target.value))
                }}
              >
                {days.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <i>日⌄</i>
            </label>

          </div>
        </fieldset>

        {/* 生年月日の入力例 */}
        <p className="example">
          例：1990年6月18日
        </p>

        {/*
          type="submit"なので、
          クリックするとformのonSubmitが実行される。
        */}
        <button type="submit">
          取扱説明書をひらく　→
        </button>

        {/* 個人情報に関する説明 */}
        <p className="privacy">
          生年月日は診断にのみ使用します。
          <br />
          入力した情報は保存されません。
        </p>

      </form>
    </section>
  )
}
