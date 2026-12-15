export type FileId =
  | "about_me.md"
  | "projects.md"
  | "skills.md"
  | "education.md"
  | "hackathons.md";

export interface VfsNode {
  name: string;
  type: "dir" | "file";
  path: string;
  fileId?: FileId;
  children?: VfsNode[];
}

export const VFS_ROOT: VfsNode = {
  name: "Desktop",
  type: "dir",
  path: "Desktop",
  children: [
    {
      name: "me",
      type: "dir",
      path: "Desktop/me",
      children: [
        {
          name: "about_me.md",
          type: "file",
          path: "Desktop/me/about_me.md",
          fileId: "about_me.md",
        },
      ],
    },
    {
      name: "professional-summary",
      type: "dir",
      path: "Desktop/professional-summary",
      children: [
        {
          name: "projects.md",
          type: "file",
          path: "Desktop/professional-summary/projects.md",
          fileId: "projects.md",
        },
        {
          name: "skills.md",
          type: "file",
          path: "Desktop/professional-summary/skills.md",
          fileId: "skills.md",
        },
        {
          name: "education.md",
          type: "file",
          path: "Desktop/professional-summary/education.md",
          fileId: "education.md",
        },
        {
          name: "hackathons.md",
          type: "file",
          path: "Desktop/professional-summary/hackathons.md",
          fileId: "hackathons.md",
        },
      ],
    },
  ],
};

export const DOWNLOADS_NODE: VfsNode = {
  name: "Downloads",
  type: "dir",
  path: "Downloads",
  children: [],
};

export function findNodeByPath(path: string): VfsNode | null {
  if (path === "Downloads") return DOWNLOADS_NODE;
  if (path === "Desktop" || path === "" || path === "~") return VFS_ROOT;

  const parts = path.replace(/^~\/?/, "").split("/").filter(Boolean);
  let current: VfsNode = VFS_ROOT;

  const startIdx = parts[0] === "Desktop" ? 1 : 0;
  for (let i = startIdx; i < parts.length; i++) {
    const next = current.children?.find((c) => c.name === parts[i]);
    if (!next) return null;
    current = next;
  }
  return current;
}

export function resolvePath(cwd: string, target: string): string {
  if (!target || target === "~") return "Desktop";
  if (target === "/") return "Desktop";

  const baseParts = cwd.split("/").filter(Boolean);
  const targetParts = target.split("/").filter(Boolean);

  if (target.startsWith("Desktop") || target.startsWith("Downloads")) {
    return targetParts.join("/");
  }

  for (const part of targetParts) {
    if (part === ".") continue;
    if (part === "..") {
      if (baseParts.length > 1) {
        baseParts.pop();
      }
    } else {
      baseParts.push(part);
    }
  }

  return baseParts.join("/") || "Desktop";
}
