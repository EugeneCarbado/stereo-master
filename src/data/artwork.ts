/**
 * Positions of the artwork in the Figma file, as [desktop, tablet, mobile].
 *
 * x is the centre as a % of the page width. y is the centre in design pixels
 * from the top (from the bottom for cornerSparkle). size is in design pixels:
 * the width of a shape, or the font size of a title. rotate is in degrees,
 * anticlockwise. One-word titles use their top-left corner instead of the centre.
 */
export type Shape = { x: number; y: number; size: number; rotate?: number };
export type Frames<T> = [desktop: T | null, tablet: T | null, mobile: T | null];
export type ArtworkName = "home" | "mixes" | "gigs" | "contact";

type Artwork = {
  title: { lines: string[]; frames: Frames<Shape> };
  subtitle?: Frames<Shape>;
  stars: Frames<Shape>[];
  sparkles: Frames<Shape>[];
  cornerSparkle?: Frames<Shape>;
};

export const artwork: Record<ArtworkName, Artwork> = {
  home: {
    title: {
      lines: ["Stereo", "Master"],
      frames: [
        { x: 47, y: 481.3, size: 215 },
        { x: 50, y: 597, size: 178 },
        { x: 50, y: 432, size: 82 },
      ],
    },
    subtitle: [
      { x: 66, y: 862.4, size: 40 },
      { x: 44, y: 968.6, size: 44 },
      { x: 40, y: 679.7, size: 22 },
    ],
    stars: [
      [
        { x: 10.67, y: 214.3, size: 156.6, rotate: 7.56 },
        { x: 10.76, y: 271.8, size: 157.21, rotate: -7.13 },
        { x: 8.41, y: 195.7, size: 73.51, rotate: -19.03 },
      ],
      [
        { x: 19.51, y: 328.3, size: 167.04, rotate: 18.1 },
        { x: 20.32, y: 392.4, size: 169.3, rotate: -18.22 },
        { x: 26.46, y: 248.8, size: 79.17, rotate: 16.41 },
      ],
      [
        { x: 7.35, y: 462.9, size: 156.6, rotate: -1.56 },
        { x: 8.11, y: 460.5, size: 157.21, rotate: -5.17 },
        { x: 11.01, y: 310.7, size: 73.51, rotate: 14.1 },
      ],
      [
        { x: 76.9, y: 212.5, size: 167.04, rotate: -15.08 },
        { x: 69.46, y: 205.4, size: 169.3, rotate: 16.47 },
        { x: 69.02, y: 139.1, size: 79.17, rotate: 6.09 },
      ],
      [
        { x: 89.29, y: 305.8, size: 177.48, rotate: -14.24 },
        { x: 82.1, y: 229, size: 181.4, rotate: 12.5 },
        { x: 81.45, y: 170.7, size: 84.82, rotate: 8.27 },
      ],
      [
        { x: 89.58, y: 789.4, size: 156.6, rotate: 6.45 },
        { x: 89.01, y: 962, size: 157.21, rotate: -16.15 },
        { x: 94.46, y: 653.5, size: 73.51, rotate: 18.06 },
      ],
      [
        { x: 78.32, y: 899.7, size: 177.48, rotate: -6.05 },
        { x: 77.2, y: 1039.4, size: 181.4, rotate: 6.76 },
        { x: 78.03, y: 732.9, size: 84.82, rotate: 12.03 },
      ],
      [
        { x: 92.97, y: 944.3, size: 156.6, rotate: -10.06 },
        { x: 94.95, y: 1077.8, size: 157.21, rotate: 13.58 },
        { x: 94.34, y: 770.4, size: 73.51, rotate: 8.88 },
      ],
    ],
    sparkles: [
      [
        { x: 70, y: 245.8, size: 79.2 },
        { x: 80, y: 358.2, size: 83.4 },
        { x: 80, y: 253.2, size: 39 },
      ],
      [
        { x: 86, y: 532.5, size: 100.8 },
        { x: 91, y: 752.2, size: 108.42 },
        { x: 91, y: 531.7, size: 50.7 },
      ],
      [
        { x: 15, y: 737.3, size: 79.2 },
        { x: 12, y: 907.4, size: 83.4 },
        { x: 12, y: 683.6, size: 39 },
      ],
      [
        { x: 23, y: 860.2, size: 100.8 },
        { x: 21, y: 1003, size: 108.42 },
        { x: 21, y: 751.2, size: 50.7 },
      ],
      [
        { x: 62, y: 921.6, size: 43.2 },
        { x: 60, y: 1110.4, size: 41.7 },
        { x: 60, y: 784.9, size: 19.5 },
      ],
    ],
  },
  mixes: {
    title: {
      lines: ["Mixes"],
      frames: [
        { x: 5, y: 205, size: 175 },
        { x: 5, y: 170, size: 140 },
        { x: 5, y: 110, size: 82 },
      ],
    },
    stars: [
      [
        { x: 54.72, y: 302.3, size: 156.6, rotate: 7.56 },
        { x: 70.4, y: 152.2, size: 169.3, rotate: 16.47 },
        { x: 76.81, y: 150.2, size: 79.17, rotate: 6.09 },
      ],
      [
        { x: 66.94, y: 222.4, size: 167.04, rotate: -15.08 },
        { x: 89.71, y: 156.9, size: 181.4, rotate: 12.5 },
        { x: 89.25, y: 95.9, size: 84.82, rotate: 8.27 },
      ],
      [
        { x: 88.83, y: 272.8, size: 177.48, rotate: -14.24 },
        null,
        null,
      ],
    ],
    sparkles: [
      [
        { x: 80.18, y: 254.6, size: 79.2 },
        null,
        null,
      ],
      [
        { x: 43.86, y: 116.6, size: 43.2 },
        { x: 77.8, y: 255.8, size: 41.7 },
        { x: 73.53, y: 67.8, size: 19.5 },
      ],
    ],
    cornerSparkle: [
      { x: 93.08, y: 68.6, size: 100.8 },
      { x: 90.73, y: 47.3, size: 83.4 },
      { x: 90.9, y: 26.5, size: 39 },
    ],
  },
  gigs: {
    title: {
      lines: ["Gigs"],
      frames: [
        { x: 5, y: 205, size: 175 },
        { x: 5, y: 170, size: 140 },
        { x: 5, y: 110, size: 82 },
      ],
    },
    stars: [
      [
        { x: 54.72, y: 302.3, size: 156.6, rotate: 7.56 },
        { x: 70.4, y: 152.2, size: 169.3, rotate: 16.47 },
        { x: 76.81, y: 150.2, size: 79.17, rotate: 6.09 },
      ],
      [
        { x: 66.94, y: 222.4, size: 167.04, rotate: -15.08 },
        { x: 89.71, y: 156.9, size: 181.4, rotate: 12.5 },
        { x: 89.25, y: 95.9, size: 84.82, rotate: 8.27 },
      ],
      [
        { x: 88.83, y: 272.8, size: 177.48, rotate: -14.24 },
        null,
        null,
      ],
    ],
    sparkles: [
      [
        { x: 80.18, y: 254.6, size: 79.2 },
        null,
        null,
      ],
      [
        { x: 43.86, y: 116.6, size: 43.2 },
        { x: 77.8, y: 255.8, size: 41.7 },
        { x: 73.53, y: 67.8, size: 19.5 },
      ],
    ],
    cornerSparkle: [
      { x: 93.08, y: 68.6, size: 100.8 },
      { x: 90.73, y: 47.3, size: 83.4 },
      { x: 90.9, y: 26.5, size: 39 },
    ],
  },
  contact: {
    title: {
      lines: ["Contact"],
      frames: [
        { x: 5, y: 241, size: 135 },
        { x: 5, y: 194, size: 100 },
        { x: 5, y: 128, size: 54 },
      ],
    },
    stars: [
      [
        { x: 66.94, y: 222.4, size: 167.04, rotate: -15.08 },
        { x: 89.71, y: 156.9, size: 181.4, rotate: 12.5 },
        { x: 89.25, y: 95.9, size: 84.82, rotate: 8.27 },
      ],
      [
        { x: 88.83, y: 272.8, size: 177.48, rotate: -14.24 },
        null,
        null,
      ],
    ],
    sparkles: [
      [
        { x: 80.18, y: 254.6, size: 79.2 },
        null,
        null,
      ],
      [
        { x: 57.06, y: 116.6, size: 43.2 },
        { x: 77.8, y: 255.8, size: 41.7 },
        { x: 73.53, y: 67.8, size: 19.5 },
      ],
    ],
    cornerSparkle: [
      { x: 93.08, y: 68.6, size: 100.8 },
      { x: 90.73, y: 47.3, size: 83.4 },
      { x: 90.9, y: 26.5, size: 39 },
    ],
  },
};
