import type { T_HTag, TArg } from './Grammar';
import type { T_Main, T_Variable, T_Mark, T_PropParser } from './CmnInterface';
import type { Config } from './Config';
import type { EventMng } from './EventMng';
import type { LayerMng } from './LayerMng';
import type { SoundMng } from './SoundMng';
import type { SysBase } from './SysBase';
declare const enum SndProcOnLoad {
    MINIMAL_STOP = 0,
    NO_TOUCH = 1,
    ALL_STOP_AND_PLAY = 2
}
export declare class ScriptIterator {
    #private;
    private readonly cfg;
    private readonly hTag;
    private readonly main;
    private readonly val;
    private readonly prpPrs;
    private readonly sndMng;
    private readonly sys;
    get scriptFn(): string;
    get idxToken(): number;
    subIdxToken(): void;
    get lineNum(): number;
    readonly addLineNum: (len: number) => void;
    jumpJustBefore(): void;
    constructor(cfg: Config, hTag: T_HTag, main: T_Main, val: T_Variable, prpPrs: T_PropParser, sndMng: SoundMng, sys: SysBase);
    noticeWait: () => void;
    static readonly MS_AUTH_TIMEOUT = 5000;
    destroy(): void;
    isBreak: (_token: string) => boolean;
    タグ解析(tag_name: string, args: string): Promise<boolean>;
    setOtherObj(evtMng: EventMng, layMng: LayerMng): void;
    noticeBreak: (_goto: boolean) => void;
    dumpErrForeLine(): void;
    jumpByRsv(hArg: TArg): boolean;
    private analyzeInit;
    nextToken: () => string;
    get isKidoku(): boolean;
    get isNextKidoku(): boolean;
    get normalWait(): number;
    loadFromMark(hArg: TArg, mark: T_Mark, snd?: SndProcOnLoad): boolean;
    get isHalted(): boolean;
    nowScrIdx(): {
        fn: string;
        idx: number;
    };
    nowMark(): T_Mark;
    nowScrFnLn(): {
        fn: string;
        ln: number;
        col_s: number;
        col_e: number;
    };
    recodeDesign(hArg: TArg): void;
    replace(idx: number, val: string): void;
}
export {};
