// Films and series I've watched, books I've read and games I've played. This file is the
// only source: edit it by hand. Each list is newest first. The home page shows the first
// entry of each list as a bento tile; /off-the-grid shows every entry.
//
// Images: put the file in public/off-the-grid/ and write its name here, e.g. "dune.jpg".
// Wide images (16:9) suit watching and playing; a portrait cover suits reading.

export type GridItem = {
  title: string;
  // One short line under the title, e.g. "Season 2" or "Frank Herbert".
  note?: string;
  // File name inside public/off-the-grid/.
  image: string;
  // Optional link, e.g. the Letterboxd, Goodreads or store page.
  href?: string;
};

export const OFF_THE_GRID: {
  watching: GridItem[];
  reading: GridItem[];
  playing: GridItem[];
} = {
  watching: [],
  reading: [],
  playing: [],
};

export const GRID_SLOTS = [
  { key: "watching", label: "Watching", heading: "Watched" },
  { key: "reading", label: "Reading", heading: "Read" },
  { key: "playing", label: "Playing now", heading: "Played" },
] as const;

export function gridCount() {
  return GRID_SLOTS.reduce((sum, { key }) => sum + OFF_THE_GRID[key].length, 0);
}
