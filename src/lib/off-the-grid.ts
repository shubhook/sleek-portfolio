// Films and series I've watched, books I've read and games I've played. This file is the
// only source: edit it by hand. The home page shows the first entry of each list as a
// bento tile; each tile opens that kind's page, which shows every entry.
//
// Images live in public/off-the-grid/. Every entry needs one.

export type GridItem = {
  title: string;
  // One short line, e.g. "Series" or "Cal Newport".
  note?: string;
  // File name inside public/off-the-grid/.
  image: string;
  // True for what I'm on right now. The home tile then says "Watching" instead of
  // "Last watched".
  now?: boolean;
};

export const GRID_KINDS = [
  {
    key: "watching",
    slug: "films",
    title: "Films & series",
    now: "Watching",
    last: "Last watched",
  },
  {
    key: "reading",
    slug: "books",
    title: "Books",
    now: "Reading",
    last: "Last read",
  },
  {
    key: "playing",
    slug: "games",
    title: "Games",
    now: "Playing now",
    last: "Last played",
  },
] as const;

export type GridKey = (typeof GRID_KINDS)[number]["key"];

export const OFF_THE_GRID: Record<GridKey, GridItem[]> = {
  watching: [
    {
      title: "The Mentalist",
      note: "Series",
      image: "the-mentalist.jpg",
      now: true,
    },
    {
      title: "How to Get Away with Murder",
      note: "Series, halfway through",
      image: "how-to-get-away-with-murder.jpg",
      now: true,
    },
    {
      title: "Spider-Man: Brand New Day",
      note: "2026",
      image: "spider-man-brand-new-day.jpg",
    },
    {
      title: "Thor: Love and Thunder",
      note: "2022",
      image: "thor-love-and-thunder.jpg",
    },
    {
      title: "Spider-Man: No Way Home",
      note: "2021",
      image: "spider-man-no-way-home.jpg",
    },
    { title: "Avengers: Endgame", note: "2019", image: "avengers-endgame.jpg" },
    {
      title: "Avengers: Infinity War",
      note: "2018",
      image: "avengers-infinity-war.jpg",
    },
    {
      title: "Ant-Man and the Wasp",
      note: "2018",
      image: "ant-man-and-the-wasp.jpg",
    },
    {
      title: "Spider-Man: Homecoming",
      note: "2017",
      image: "spider-man-homecoming.jpg",
    },
    {
      title: "Blade Runner 2049",
      note: "2017",
      image: "blade-runner-2049.jpg",
    },
    { title: "Thor: Ragnarok", note: "2017", image: "thor-ragnarok.jpg" },
    {
      title: "Avengers: Age of Ultron",
      note: "2015",
      image: "avengers-age-of-ultron.jpg",
    },
    { title: "Ant-Man", note: "2015", image: "ant-man.jpg" },
    {
      title: "Thor: The Dark World",
      note: "2013",
      image: "thor-the-dark-world.jpg",
    },
    { title: "The Avengers", note: "2012", image: "the-avengers.jpg" },
    {
      title: "The Dark Knight Rises",
      note: "2012",
      image: "the-dark-knight-rises.jpg",
    },
    { title: "Thor", note: "2011", image: "thor.jpg" },
    { title: "The Dark Knight", note: "2008", image: "the-dark-knight.jpg" },
    {
      title: "The Incredible Hulk",
      note: "2008",
      image: "the-incredible-hulk.jpg",
    },
    { title: "Batman Begins", note: "2005", image: "batman-begins.jpg" },
    { title: "Hulk", note: "2003", image: "hulk.jpg" },
    { title: "Suits", note: "Series", image: "suits.jpg" },
  ],
  reading: [
    { title: "Deep Work", note: "Cal Newport", image: "deep-work.jpg" },
    { title: "Zero to One", note: "Peter Thiel", image: "zero-to-one.jpg" },
    {
      title: "Thinking, Fast and Slow",
      note: "Daniel Kahneman",
      image: "thinking-fast-and-slow.jpg",
    },
  ],
  playing: [
    { title: "Grand Theft Auto V", image: "gta-v-cover.jpg" },
    { title: "Rocket League", image: "rocket-league-cover.jpg" },
    { title: "Minecraft", image: "minecraft-cover.jpg" },
    { title: "Call of Duty", image: "call-of-duty-cover.jpg" },
    { title: "Need for Speed: Most Wanted", image: "nfs-most-wanted-cover.jpg" },
    { title: "Grand Theft Auto: San Andreas", image: "gta-san-andreas-cover.jpg" },
    { title: "Grand Theft Auto: Vice City", image: "gta-vice-city-cover.jpg" },
  ],
};

export function gridKind(slug: string) {
  return GRID_KINDS.find((kind) => kind.slug === slug);
}
