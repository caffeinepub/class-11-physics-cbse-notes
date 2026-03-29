import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ChapterProgress {
    studied: boolean;
    chapterName: string;
}
export interface backendInterface {
    getChapterProgress(): Promise<Array<ChapterProgress>>;
    getCurrentStreak(): Promise<bigint>;
    getDailyStudyGoal(): Promise<bigint>;
    setDailyStudyGoal(goal: bigint): Promise<void>;
    toggleChapterStudied(chapterName: string): Promise<boolean>;
}
