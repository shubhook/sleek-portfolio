// What I'm watching, reading and playing right now, shown as the "off the grid" section on
// the home page. Edit this file by hand.
//
// Images: put the file in public/off-the-grid/ and write its name here, for example
// "dune.jpg". Wide images (16:9) suit watching and playing; a portrait cover suits reading.
// Leave a slot as null to hide its tile. The section is hidden when all three are null.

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
  watching: GridItem | null;
  reading: GridItem | null;
  playing: GridItem | null;
} = {
  watching: null,
  reading: null,
  playing: null,
};
