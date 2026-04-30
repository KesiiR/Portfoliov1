import path from "node:path";
import { promises as fs } from "node:fs";
import { compileMDX } from "next-mdx-remote/rsc";

const CONTENT_DIR = path.join(process.cwd(), "content", "projects");

export async function getProjectMdx(slug: string) {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  try {
    const source = await fs.readFile(filePath, "utf8");
    return source;
  } catch {
    return null;
  }
}
