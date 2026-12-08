export declare function zipSave(dir: string, store: string, out: string): Promise<void>;
export declare function unzipSave(inp: string, out: string, chk?: (dir: string) => void): Promise<void>;
export declare function recoverSave(out: string): Promise<void>;
