import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

// The home screen icon on iPhone and iPad, and the icon some search results show: the avatar.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const avatar = await readFile(join(process.cwd(), "public/avatar.jpg"));
  const src = `data:image/jpeg;base64,${avatar.toString("base64")}`;
  return new ImageResponse(
    <img src={src} width={180} height={180} alt="" />,
    size,
  );
}
