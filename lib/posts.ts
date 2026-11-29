// Helper server-only untuk halaman /tulisan: baca index + render markdown
// (renderer mini: paragraf, h1/h2, list, **bold**, *italic*, `code`).
import fs from "fs";
import path from "path";

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "tulisan");

export function getAllPosts(): PostMeta[] {
  const index = JSON.parse(
    fs.readFileSync(path.join(CONTENT_DIR, "index.json"), "utf8")
  ) as PostMeta[];
  return [...index].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): { meta: PostMeta; html: string } | null {
  const file = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return null;
  const fm: Record<string, string> = {};
  m[1].split("\n").forEach((line) => {
    const i = line.indexOf(":");
    if (i > 0) {
      fm[line.slice(0, i).trim()] = line
        .slice(i + 1)
        .trim()
        .replace(/^"|"$/g, "");
    }
  });
  const meta: PostMeta = {
    slug,
    title: fm.title || slug,
    date: fm.date || "",
    description: fm.description || "",
  };
  return { meta, html: mdToHtml(m[2]) };
}

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inline(s: string): string {
  return esc(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

export function mdToHtml(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
  let para: string[] = [];
  let list: string[] = [];
  const flushPara = () => {
    if (para.length) {
      out.push(`<p>${inline(para.join(" "))}</p>`);
      para = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      out.push(`<ul>${list.map((li) => `<li>${inline(li)}</li>`).join("")}</ul>`);
      list = [];
    }
  };
  for (const line of lines) {
    const t = line.trim();
    if (t.startsWith("## ")) {
      flushPara();
      flushList();
      out.push(`<h2>${inline(t.slice(3))}</h2>`);
    } else if (t.startsWith("# ")) {
      flushPara();
      flushList();
      out.push(`<h2>${inline(t.slice(2))}</h2>`);
    } else if (/^[-*] /.test(t)) {
      flushPara();
      list.push(t.slice(2));
    } else if (t === "") {
      flushPara();
      flushList();
    } else {
      flushList();
      para.push(t);
    }
  }
  flushPara();
  flushList();
  return out.join("\n");
}
