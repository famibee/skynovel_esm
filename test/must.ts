// テスト用。null・undefined なら、その場で失敗させる（`!` の代わり）
export function must<T>(v: T): NonNullable<T> {
	if (v === null || v === undefined) throw new Error('値がありません');
	return v;
}
