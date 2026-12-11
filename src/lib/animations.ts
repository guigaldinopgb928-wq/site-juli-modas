export const motionDurations = {
  fast: 0.22,
  base: 0.55,
  slow: 0.9,
  narrative: 1.2
};

export const easings = {
  organic: [0.22, 1, 0.36, 1] as const,
  entrance: "power3.out",
  cover: "power4.inOut",
  exit: "expo.out"
};

export const stagger = {
  tight: 0.04,
  base: 0.08,
  relaxed: 0.12
};
