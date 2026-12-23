// One frame of a count-up: eased, whole numbers, ends exactly on the target.
export const countStep = (from: number, to: number, t: number): number => Math.round(from + (to - from) * (1 - (1 - Math.min(1, Math.max(0, t))) ** 3));
