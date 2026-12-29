/**
 * Where the float images shrink to — as a fraction of the logo's height,
 * measured down from the logo's center. 50px at the 240px design size
 * (h-60 = 15rem at root 16). 50 / 240 = 0.2083.
 */
export const IMAGE_SHRINK_FRACTION = 0.208333;

/**
 * Where the scroll-lines originate — as a fraction of the logo's height.
 * Must be greater than IMAGE_SHRINK_FRACTION (so the origin sits below
 * the shrink point). 58 / 240 = 0.241667.
 */
export const LINE_ORIGIN_FRACTION = 0.241667;
