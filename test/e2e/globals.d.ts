/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// テストページが globalThis に生やす物の型。実体は app/main.ts と app/probe.ts、
//	ほかは各テストが page.evaluate() の中で置く記録用

import type {T_PROBE} from './app/probe';
import type {T_SNDBUF, T_CHSTYLE} from './snPage';

// SysWeb のうち、テストが覗く部分だけ（protected を含む）
export type T_SYS_PEEK = {
	flush(isNow?: boolean): void;
	data	: {mark: {[place: string]: unknown}};
	val		: {
		getVal(nm: string): unknown;
		setMark(place: number | string, mark: object): void;
	};
	main?	: {
		resumeByJumpOrCall(hArg: {label: string}): void;
		resume(): void;
		errScript(mes: string, isThrow?: boolean): void;
	};
	decAB	: (ab: ArrayBuffer)=> Promise<unknown>;
};

export type T_SN = {
	sys			: T_SYS_PEEK;
	isWait()	: boolean;
	isSkipping(): boolean;
	skip(v: boolean): void;
	auto(v?: boolean): boolean;
	jump(label: string, fn?: string): void;
	breakPlayback(): void;
	holdPlayback(): void;
	releasePlayback(): void;
	resume(): void;
	val(nm: string): unknown;
	sndBufs()	: T_SNDBUF[];
	stopse(buf: string): void;
	glbVolume()	: number;
	chStyle(io: 'in' | 'out', nm: string): T_CHSTYLE | undefined;
};

declare global {
	var __sn		: T_SN;
	var __probe		: T_PROBE;
	var __opened	: string[];	// window.open の記録
	var __key		: string;	// 親に届いたキー
	var __ev		: Event;	// 拾ったイベント
}
