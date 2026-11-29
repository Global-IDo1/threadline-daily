export type Parent = {
    id: string;
    tag: string;
    handle: string;
    text: string;
};
export type Reply = {
    id: string;
    text: string;
    answer: string;
    explanation: string;
};
export type Puzzle = {
    slug: string;
    title: string;
    category: string;
    prompt: string;
    parents: Parent[];
    replies: Reply[];
};
export declare const PUZZLES: Puzzle[];
