import { google } from "googleapis";
import matter from "gray-matter";
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";
import type { ContentItem, ContentCategory } from "../src/types/content";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CATEGORIES: ContentCategory[] = [
  "ai-projects",
  "ai-agents",
  "cooking",
  "gymming",
  "religious-education",
];

const TARGET_DIR = path.resolve(__dirname, "../src/data/generated");

async function syncDrive() {
  const serviceAccountJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  const rootFolderId = process.env.WFHUBBY_CONTENT_ROOT_ID;

  if (!serviceAccountJson || !rootFolderId) {
    console.log(
      "⚠️  [sync-drive] Missing GOOGLE_SERVICE_ACCOUNT_JSON or WFHUBBY_CONTENT_ROOT_ID."
    );
    console.log(
      "ℹ️  [sync-drive] Falling back to existing static seed JSON files in src/data/generated/"
    );

    // Verify fallback files exist
    if (!fs.existsSync(TARGET_DIR)) {
      fs.mkdirSync(TARGET_DIR, { recursive: true });
    }
    return;
  }

  console.log("🚀 [sync-drive] Authenticating with Google Drive API v3...");
  const credentials = JSON.parse(serviceAccountJson);
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });

  const drive = google.drive({ version: "v3", auth });

  // List subfolders inside root
  const subfoldersRes = await drive.files.list({
    q: `'${rootFolderId}' in parents and mimeType = 'application/vnd.google-apps.folder' and trashed = false`,
    fields: "files(id, name)",
  });

  const subfolders = subfoldersRes.data.files || [];
  console.log(
    `📂 [sync-drive] Found ${subfolders.length} subfolders in Google Drive content root.`
  );

  for (const category of CATEGORIES) {
    const matchedFolder = subfolders.find(
      (f) => f.name?.toLowerCase() === category.toLowerCase()
    );

    if (!matchedFolder || !matchedFolder.id) {
      console.log(`⚠️  [sync-drive] No folder found for category '${category}'. Preserving existing fallback.`);
      continue;
    }

    console.log(`📥 [sync-drive] Fetching files for '${category}' (${matchedFolder.id})...`);

    // List Markdown or text files
    const filesRes = await drive.files.list({
      q: `'${matchedFolder.id}' in parents and trashed = false and (name contains '.md' or mimeType = 'text/plain' or mimeType = 'text/markdown')`,
      fields: "files(id, name, modifiedTime)",
    });

    const driveFiles = filesRes.data.files || [];
    const items: ContentItem[] = [];

    for (const file of driveFiles) {
      if (!file.id) continue;

      const fileContentRes = await drive.files.get(
        { fileId: file.id, alt: "media" },
        { responseType: "text" }
      );

      const rawText = fileContentRes.data as string;
      const { data: frontmatter, content } = matter(rawText);

      const slug =
        frontmatter.slug ||
        file.name?.replace(/\.[^/.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

      const item: ContentItem = {
        id: frontmatter.id || file.id,
        slug,
        category,
        title: frontmatter.title || file.name || "Untitled",
        summary: frontmatter.summary || "",
        contentMarkdown: content || "",
        coverImage: frontmatter.coverImage || `/images/${category}/placeholder.jpg`,
        featured: Boolean(frontmatter.featured),
        date: frontmatter.date || file.modifiedTime?.split("T")[0] || new Date().toISOString().split("T")[0],
        tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
        githubUrl: frontmatter.githubUrl,
        liveUrl: frontmatter.liveUrl,
        agentCapabilities: frontmatter.agentCapabilities,
        architecture: frontmatter.architecture,
        meta: frontmatter.meta,
      };

      items.push(item);
    }

    // Write category JSON file
    const outputPath = path.join(TARGET_DIR, `${category}.json`);
    fs.writeFileSync(outputPath, JSON.stringify(items, null, 2), "utf-8");
    console.log(`✅ [sync-drive] Wrote ${items.length} items to ${outputPath}`);
  }

  console.log("🎉 [sync-drive] Sync completed successfully!");
}

syncDrive().catch((err) => {
  console.error("❌ [sync-drive] Error during sync:", err);
  process.exit(1);
});
