import { type Puzzle } from '../data/puzzles';
export type PublicPuzzle = Omit<Puzzle, 'replies'> & {
    date: string;
    id: string;
    replies: Array<{
        id: string;
        text: string;
    }>;
};
export declare function utcDate(now?: Date): string;
export declare function getPuzzleForDate(date: string): Puzzle & {
    date: string;
    id: string;
};
export declare function getDailyPuzzle(now?: Date): Puzzle & {
    date: string;
    id: string;
};
export declare function toPublicPuzzle(puzzle: Puzzle & {
    date: string;
    id: string;
}): PublicPuzzle;
export type Validation = {
    correct: number;
    total: number;
    details: Array<{
        replyId: string;
        correct: boolean;
        parentId: string;
        parentTag: string;
        explanation: string;
    }>;
};
export declare function validateLinks(puzzle: Puzzle, links: Record<string, string>): Validation;
/** Accuracy always outweighs speed; time only breaks ties between equal scores. */
export declare function calculateScore(correct: number, total: number, elapsedSeconds: number): number;
