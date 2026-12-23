import { supabase } from "@/integrations/supabase/client";
import { defaultWorks } from "@/data/defaultWorks";
import type { ClientWork, GridSpan, WorkBlock, WorkCategory } from "@/types/works";

const STORAGE_KEY = "sds_client_works_v1";

interface DbWorkRow {
  id: string;
  client_name: string;
  title: string;
  category: string;
  services: string[] | null;
  summary: string;
  website_url: string | null;
  linkedin_url: string | null;
  cover_image: string | null;
  grid_span: number;
  sort_order: number;
  show_on_home: boolean;
  is_published: boolean;
  blocks: WorkBlock[] | null;
}

function mapRowToWork(row: DbWorkRow): ClientWork {
  return {
    id: row.id,
    clientName: row.client_name,
    title: row.title,
    category: (row.category as WorkCategory) || "Web & UI/UX",
    services: row.services || [],
    summary: row.summary || "",
    websiteUrl: row.website_url || undefined,
    linkedinUrl: row.linkedin_url || undefined,
    coverImage: row.cover_image || undefined,
    gridSpan: ([4, 6, 8, 12].includes(row.grid_span) ? row.grid_span : 6) as GridSpan,
    sortOrder: row.sort_order ?? 0,
    showOnHome: row.show_on_home ?? true,
    isPublished: row.is_published ?? true,
    blocks: Array.isArray(row.blocks) ? row.blocks : [],
  };
}

function mapWorkToRow(work: ClientWork): DbWorkRow {
  return {
    id: work.id,
    client_name: work.clientName,
    title: work.title,
    category: work.category,
    services: work.services,
    summary: work.summary,
    website_url: work.websiteUrl || null,
    linkedin_url: work.linkedinUrl || null,
    cover_image: work.coverImage || null,
    grid_span: work.gridSpan,
    sort_order: work.sortOrder,
    show_on_home: work.showOnHome,
    is_published: work.isPublished,
    blocks: work.blocks,
  };
}

export function getLocalWorks(): ClientWork[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultWorks;
    const parsed = JSON.parse(raw) as ClientWork[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultWorks;
  } catch {
    return defaultWorks;
  }
}

export function saveLocalWorks(works: ClientWork[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(works));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchWorks(): Promise<{ works: ClientWork[]; source: "supabase" | "local" }> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from("client_works")
      .select("*")
      .order("sort_order", { ascending: true });

    if (!error && Array.isArray(data) && data.length > 0) {
      const mapped = data.map(mapRowToWork);
      saveLocalWorks(mapped);
      return { works: mapped, source: "supabase" };
    }
  } catch {
    // Fallback to local works when Supabase table isn't provisioned yet
  }
  return {
    works: [...getLocalWorks()].sort((a, b) => a.sortOrder - b.sortOrder),
    source: "local",
  };
}

export async function upsertWork(
  work: ClientWork
): Promise<{ ok: boolean; syncedToSupabase: boolean; error?: string }> {
  const local = getLocalWorks();
  const exists = local.some((w) => w.id === work.id);
  const updated = exists ? local.map((w) => (w.id === work.id ? work : w)) : [...local, work];
  saveLocalWorks(updated);

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any)
      .from("client_works")
      .upsert(mapWorkToRow(work), { onConflict: "id" });

    if (error) {
      return { ok: true, syncedToSupabase: false, error: error.message };
    }
    return { ok: true, syncedToSupabase: true };
  } catch (err) {
    return {
      ok: true,
      syncedToSupabase: false,
      error: err instanceof Error ? err.message : "Supabase sync unavailable",
    };
  }
}

export async function saveAllWorksOrder(works: ClientWork[]): Promise<void> {
  const ordered = works.map((w, idx) => ({ ...w, sortOrder: idx + 1 }));
  saveLocalWorks(ordered);

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any)
      .from("client_works")
      .upsert(ordered.map(mapWorkToRow), { onConflict: "id" });
  } catch {
    // Local order is already saved
  }
}

export async function deleteWork(id: string): Promise<void> {
  const filtered = getLocalWorks().filter((w) => w.id !== id);
  saveLocalWorks(filtered);

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from("client_works").delete().eq("id", id);
  } catch {
    // Local delete is already applied
  }
}

export async function uploadWorkMedia(
  file: File
): Promise<{ url: string; mediaType: "image" | "video"; fromStorage: boolean }> {
  const mediaType = file.type.startsWith("video/") ? "video" : "image";
  const ext = file.name.split(".").pop() || "bin";
  const path = `works/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  try {
    const { error } = await supabase.storage.from("client-media").upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });
    if (!error) {
      const { data } = supabase.storage.from("client-media").getPublicUrl(path);
      return { url: data.publicUrl, mediaType, fromStorage: true };
    }
  } catch {
    // Fall back to object/data URL for local preview
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        url: typeof reader.result === "string" ? reader.result : URL.createObjectURL(file),
        mediaType,
        fromStorage: false,
      });
    };
    reader.readAsDataURL(file);
  });
}
