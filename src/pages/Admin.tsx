import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Figma,
  Home,
  Image as ImageIcon,
  Instagram,
  Link2,
  Linkedin,
  LogOut,
  Plus,
  Quote,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import {
  deleteWork,
  fetchWorks,
  saveAllWorksOrder,
  saveLocalWorks,
  uploadWorkMedia,
  upsertWork,
} from "@/lib/worksStore";
import { defaultWorks } from "@/data/defaultWorks";
import { WorkBlockRenderer } from "@/components/WorkBlockRenderer";
import type {
  ClientWork,
  GridSpan,
  WorkBlock,
  WorkBlockType,
  WorkCategory,
} from "@/types/works";

const categories: WorkCategory[] = [
  "Motion & Video",
  "Web & UI/UX",
  "Branding & Social",
  "Marketing Collaterals",
];

const spanOptions: { value: GridSpan; label: string }[] = [
  { value: 4, label: "Small (1/3 width)" },
  { value: 6, label: "Medium (1/2 width)" },
  { value: 8, label: "Wide (2/3 width)" },
  { value: 12, label: "Full Banner (12/12)" },
];

const Admin = () => {
  const [works, setWorks] = useState<ClientWork[]>(defaultWorks);
  const [selectedId, setSelectedId] = useState<string>(defaultWorks[0].id);
  const [dataSource, setDataSource] = useState<"supabase" | "local">("local");
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Optional Supabase Auth state
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    fetchWorks().then(({ works: loaded, source }) => {
      setWorks(loaded);
      setDataSource(source);
      if (loaded.length > 0) setSelectedId(loaded[0].id);
    });

    supabase.auth.getSession().then(({ data }) => {
      setUserEmail(data.session?.user?.email ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const selected = works.find((w) => w.id === selectedId) || works[0] || null;

  const updateSelected = (patch: Partial<ClientWork>) => {
    if (!selected) return;
    setWorks((prev) => prev.map((w) => (w.id === selected.id ? { ...w, ...patch } : w)));
  };

  const handleSaveWork = async () => {
    if (!selected) return;
    setIsSaving(true);
    const res = await upsertWork(selected);
    setIsSaving(false);

    toast({
      title: res.syncedToSupabase ? "Saved to Cloud & Browser" : "Saved Locally",
      description: res.syncedToSupabase
        ? `${selected.clientName} is live across all visitors.`
        : "Updated in your browser preview. Run the Supabase SQL migration & sign in to sync globally.",
    });
  };

  const handleMoveWork = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= works.length) return;
    const next = [...works];
    [next[index], next[target]] = [next[target], next[index]];
    const reordered = next.map((w, i) => ({ ...w, sortOrder: i + 1 }));
    setWorks(reordered);
    await saveAllWorksOrder(reordered);
  };

  const handleCreateWork = () => {
    const newId = `work-${Date.now()}`;
    const newWork: ClientWork = {
      id: newId,
      clientName: "New Client",
      title: "Custom Project",
      category: "Web & UI/UX",
      services: ["Website"],
      summary: "Describe the brand and what Sky Design Studio delivered.",
      linkedinUrl: "https://www.linkedin.com",
      websiteUrl: "",
      gridSpan: 6,
      sortOrder: works.length + 1,
      showOnHome: true,
      isPublished: true,
      blocks: [],
    };
    const next = [newWork, ...works].map((w, i) => ({ ...w, sortOrder: i + 1 }));
    setWorks(next);
    setSelectedId(newId);
    saveLocalWorks(next);
  };

  const handleDeleteWork = async (id: string) => {
    const next = works.filter((w) => w.id !== id);
    setWorks(next);
    if (selectedId === id) setSelectedId(next[0]?.id || "");
    await deleteWork(id);
    toast({ title: "Client work removed" });
  };

  const handleResetDefaults = () => {
    setWorks(defaultWorks);
    setSelectedId(defaultWorks[0].id);
    saveLocalWorks(defaultWorks);
    toast({ title: "Reset to 7 primary clients" });
  };

  const addBlock = (type: WorkBlockType) => {
    if (!selected) return;
    const presets: Record<WorkBlockType, WorkBlock> = {
      figma: {
        id: `blk-${Date.now()}`,
        type: "figma",
        title: "Interactive Figma Prototype",
        url: "https://www.figma.com/file/...",
        caption: "Interactive design system & user flows",
      },
      instagram_reel: {
        id: `blk-${Date.now()}`,
        type: "instagram_reel",
        title: "Launch Reel",
        url: "https://www.instagram.com/reel/...",
        caption: "Motion graphics & campaign cut",
      },
      media: {
        id: `blk-${Date.now()}`,
        type: "media",
        title: "Showcase Asset",
        url: "",
        mediaType: "image",
        caption: "",
      },
      metrics: {
        id: `blk-${Date.now()}`,
        type: "metrics",
        title: "Impact",
        metrics: [
          { label: "Impact", value: "+40% Engagement" },
          { label: "Timeline", value: "3 Weeks" },
        ],
      },
      quote: {
        id: `blk-${Date.now()}`,
        type: "quote",
        quoteText: "Sky Design Studio elevated our entire brand presence.",
        quoteAuthor: `${selected.clientName} Leadership`,
      },
      link: {
        id: `blk-${Date.now()}`,
        type: "link",
        title: "View Live Deliverable",
        url: selected.websiteUrl || "https://",
      },
    };

    updateSelected({ blocks: [...selected.blocks, presets[type]] });
  };

  const updateBlock = (blockId: string, patch: Partial<WorkBlock>) => {
    if (!selected) return;
    updateSelected({
      blocks: selected.blocks.map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
    });
  };

  const moveBlock = (index: number, dir: -1 | 1) => {
    if (!selected) return;
    const target = index + dir;
    if (target < 0 || target >= selected.blocks.length) return;
    const next = [...selected.blocks];
    [next[index], next[target]] = [next[target], next[index]];
    updateSelected({ blocks: next });
  };

  const removeBlock = (blockId: string) => {
    if (!selected) return;
    updateSelected({ blocks: selected.blocks.filter((b) => b.id !== blockId) });
  };

  const handleFileUpload = async (file: File, targetBlockId?: string) => {
    setIsUploading(true);
    const result = await uploadWorkMedia(file);
    setIsUploading(false);

    if (targetBlockId) {
      updateBlock(targetBlockId, { url: result.url, mediaType: result.mediaType });
    } else {
      updateSelected({ coverImage: result.url });
    }

    toast({
      title: result.fromStorage ? "Uploaded to Supabase Storage" : "Attached Locally",
      description: result.fromStorage
        ? "File is hosted in your client-media bucket."
        : "Saved locally for preview. Configure Supabase Storage for public cloud hosting.",
    });
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: authEmail,
      password: authPassword,
    });
    setAuthLoading(false);
    if (error) {
      toast({ title: "Sign-in failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Signed in to Studio Admin" });
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="pt-28 pb-20 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-border/60">
          <div>
            <span className="text-primary text-xs font-semibold uppercase tracking-widest">
              // Sky Design Studio CMS
            </span>
            <h1 className="text-2xl sm:text-3xl font-display font-bold mt-1">
              Client Works &amp; Component Studio
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Source:{" "}
              <span className="text-foreground font-medium">
                {dataSource === "supabase" ? "Supabase Cloud" : "Local Browser + Default Seed"}
              </span>
              {userEmail ? ` · Signed in as ${userEmail}` : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="outline" size="sm" onClick={() => setShowPreview((p) => !p)}>
              {showPreview ? <EyeOff className="w-4 h-4 mr-1.5" /> : <Eye className="w-4 h-4 mr-1.5" />}
              {showPreview ? "Hide Preview" : "Live Preview"}
            </Button>
            <Button variant="outline" size="sm" onClick={handleResetDefaults}>
              <RotateCcw className="w-4 h-4 mr-1.5" />
              Reset 7 Primary
            </Button>
            <Button size="sm" onClick={handleCreateWork}>
              <Plus className="w-4 h-4 mr-1.5" />
              Add Client Work
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link to="/">View Home →</Link>
            </Button>
          </div>
        </div>

        {/* Optional Supabase Auth Strip */}
        {!userEmail ? (
          <form
            onSubmit={handleSignIn}
            className="rounded-xl border border-border/60 bg-card/50 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
          >
            <div className="text-xs text-muted-foreground">
              <strong className="text-foreground">Cloud Sync (Optional):</strong> Sign in with your
              Supabase Admin account to publish changes globally, or edit freely in local preview mode.
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Input
                type="email"
                placeholder="Admin email"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="h-9 w-44 text-xs"
              />
              <Input
                type="password"
                placeholder="Password"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className="h-9 w-36 text-xs"
              />
              <Button type="submit" size="sm" disabled={authLoading} className="h-9">
                {authLoading ? "Signing in..." : "Sign In"}
              </Button>
            </div>
          </form>
        ) : (
          <div className="rounded-xl border border-primary/30 bg-primary/5 px-4 py-2.5 flex items-center justify-between text-xs">
            <span>Authenticated as <strong>{userEmail}</strong> — changes sync to Supabase.</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => supabase.auth.signOut()}
              className="h-7 text-xs"
            >
              <LogOut className="w-3.5 h-3.5 mr-1" />
              Sign out
            </Button>
          </div>
        )}

        {/* Main Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Ordered Client List */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Order &amp; Placement ({works.length})
            </h2>
            <div className="space-y-2">
              {works.map((work, idx) => {
                const active = selected?.id === work.id;
                return (
                  <div
                    key={work.id}
                    onClick={() => setSelectedId(work.id)}
                    className={`cursor-pointer rounded-xl border p-3.5 transition-all ${
                      active
                        ? "border-primary bg-primary/10"
                        : "border-border/50 bg-card/50 hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-sm truncate">{work.clientName}</p>
                        <p className="text-xs text-muted-foreground truncate">{work.title}</p>
                      </div>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-background border border-border/60 shrink-0">
                        {work.gridSpan}/12
                      </span>
                    </div>

                    <div
                      className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-border/40"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleMoveWork(idx, -1)}
                          aria-label={`Move ${work.clientName} up`}
                          className="p-1 rounded border border-border/50 hover:border-primary"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleMoveWork(idx, 1)}
                          aria-label={`Move ${work.clientName} down`}
                          className="p-1 rounded border border-border/50 hover:border-primary"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            setWorks((prev) =>
                              prev.map((w) =>
                                w.id === work.id ? { ...w, showOnHome: !w.showOnHome } : w
                              )
                            )
                          }
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium ${
                            work.showOnHome
                              ? "bg-primary/20 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Home className="w-3 h-3" />
                          {work.showOnHome ? "Home" : "Clients Only"}
                        </button>
                        <button
                          onClick={() => handleDeleteWork(work.id)}
                          aria-label={`Delete ${work.clientName}`}
                          className="p-1 rounded text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Editor & Block Composer */}
          {selected && (
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-2xl border border-border/60 bg-card/60 p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/50">
                  <div>
                    <h2 className="text-lg font-bold">{selected.clientName}</h2>
                    <p className="text-xs text-muted-foreground">
                      Configure metadata, LinkedIn connection, card size, and modular blocks
                    </p>
                  </div>
                  <Button onClick={handleSaveWork} disabled={isSaving}>
                    <Save className="w-4 h-4 mr-2" />
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                </div>

                {/* Metadata Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Client Name</label>
                    <Input
                      value={selected.clientName}
                      onChange={(e) => updateSelected({ clientName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Project / Scope Title</label>
                    <Input
                      value={selected.title}
                      onChange={(e) => updateSelected({ title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Category</label>
                    <select
                      value={selected.category}
                      onChange={(e) => updateSelected({ category: e.target.value as WorkCategory })}
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                    >
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">
                      Card Width on Home Bento Grid
                    </label>
                    <select
                      value={selected.gridSpan}
                      onChange={(e) =>
                        updateSelected({ gridSpan: Number(e.target.value) as GridSpan })
                      }
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                    >
                      {spanOptions.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                      <Linkedin className="w-3.5 h-3.5 text-primary" /> LinkedIn URL
                    </label>
                    <Input
                      placeholder="https://www.linkedin.com/company/..."
                      value={selected.linkedinUrl || ""}
                      onChange={(e) => updateSelected({ linkedinUrl: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                      <Link2 className="w-3.5 h-3.5 text-primary" /> Website URL
                    </label>
                    <Input
                      placeholder="https://..."
                      value={selected.websiteUrl || ""}
                      onChange={(e) => updateSelected({ websiteUrl: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Services (comma-separated)
                  </label>
                  <Input
                    value={selected.services.join(", ")}
                    onChange={(e) =>
                      updateSelected({
                        services: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Brand &amp; Work Summary</label>
                  <Textarea
                    rows={3}
                    value={selected.summary}
                    onChange={(e) => updateSelected({ summary: e.target.value })}
                  />
                </div>

                {/* Cover Upload */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-dashed border-border/70 bg-background/40">
                  <div className="text-xs">
                    <p className="font-medium">Cover Thumbnail (Optional)</p>
                    <p className="text-muted-foreground truncate max-w-md">
                      {selected.coverImage ? "Cover image attached" : "Upload an image or paste a URL below"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Or paste cover image URL"
                      value={selected.coverImage || ""}
                      onChange={(e) => updateSelected({ coverImage: e.target.value })}
                      className="h-8 w-48 text-xs"
                    />
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground text-xs font-medium hover:bg-secondary/80">
                      <Upload className="w-3.5 h-3.5" />
                      {isUploading ? "Uploading..." : "Upload"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload(file);
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* Modular Component Palette */}
                <div className="pt-4 border-t border-border/50 space-y-3">
                  <div>
                    <h3 className="text-sm font-bold">Modular Page Components</h3>
                    <p className="text-xs text-muted-foreground">
                      Attach Figma files, Instagram Reels, media uploads, metrics, or quotes in any order.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="outline" size="sm" onClick={() => addBlock("figma")}>
                      <Figma className="w-3.5 h-3.5 mr-1.5 text-primary" />+ Figma File
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => addBlock("instagram_reel")}
                    >
                      <Instagram className="w-3.5 h-3.5 mr-1.5 text-pink-400" />+ Instagram Reel
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => addBlock("media")}>
                      <ImageIcon className="w-3.5 h-3.5 mr-1.5 text-primary" />+ Image / Video
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => addBlock("metrics")}>
                      <Sparkles className="w-3.5 h-3.5 mr-1.5 text-primary" />+ Impact Metrics
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => addBlock("quote")}>
                      <Quote className="w-3.5 h-3.5 mr-1.5 text-primary" />+ Quote
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => addBlock("link")}>
                      <Link2 className="w-3.5 h-3.5 mr-1.5 text-primary" />+ Live Link
                    </Button>
                  </div>

                  {/* Active Blocks */}
                  <div className="space-y-3">
                    {selected.blocks.map((block, bIdx) => (
                      <div
                        key={block.id}
                        className="rounded-xl border border-border/60 bg-background/60 p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-primary">
                            {block.type.replace("_", " ")}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => moveBlock(bIdx, -1)}
                              className="p-1 rounded border border-border/50 hover:border-primary"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveBlock(bIdx, 1)}
                              className="p-1 rounded border border-border/50 hover:border-primary"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeBlock(block.id)}
                              className="p-1 rounded text-muted-foreground hover:text-destructive"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {(block.type === "figma" ||
                          block.type === "instagram_reel" ||
                          block.type === "link") && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <Input
                              placeholder="Component Title"
                              value={block.title || ""}
                              onChange={(e) => updateBlock(block.id, { title: e.target.value })}
                            />
                            <Input
                              placeholder="URL (Figma, Instagram Reel, or Website)"
                              value={block.url || ""}
                              onChange={(e) => updateBlock(block.id, { url: e.target.value })}
                            />
                            {block.type !== "link" && (
                              <Input
                                className="sm:col-span-2"
                                placeholder="Short caption"
                                value={block.caption || ""}
                                onChange={(e) => updateBlock(block.id, { caption: e.target.value })}
                              />
                            )}
                          </div>
                        )}

                        {block.type === "media" && (
                          <div className="space-y-3">
                            <div className="flex flex-wrap gap-2">
                              <Input
                                className="flex-1 min-w-[200px]"
                                placeholder="Media URL or upload"
                                value={block.url || ""}
                                onChange={(e) => updateBlock(block.id, { url: e.target.value })}
                              />
                              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">
                                <Upload className="w-3.5 h-3.5" />
                                Upload File
                                <input
                                  type="file"
                                  accept="image/*,video/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) handleFileUpload(file, block.id);
                                  }}
                                />
                              </label>
                            </div>
                            <Input
                              placeholder="Caption"
                              value={block.caption || ""}
                              onChange={(e) => updateBlock(block.id, { caption: e.target.value })}
                            />
                          </div>
                        )}

                        {block.type === "metrics" && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {(block.metrics || []).map((m, mIdx) => (
                              <div key={mIdx} className="flex gap-2">
                                <Input
                                  placeholder="Label"
                                  value={m.label}
                                  onChange={(e) => {
                                    const nextMetrics = [...(block.metrics || [])];
                                    nextMetrics[mIdx] = { ...m, label: e.target.value };
                                    updateBlock(block.id, { metrics: nextMetrics });
                                  }}
                                />
                                <Input
                                  placeholder="Value"
                                  value={m.value}
                                  onChange={(e) => {
                                    const nextMetrics = [...(block.metrics || [])];
                                    nextMetrics[mIdx] = { ...m, value: e.target.value };
                                    updateBlock(block.id, { metrics: nextMetrics });
                                  }}
                                />
                              </div>
                            ))}
                          </div>
                        )}

                        {block.type === "quote" && (
                          <div className="space-y-2">
                            <Textarea
                              rows={2}
                              placeholder="Client quote..."
                              value={block.quoteText || ""}
                              onChange={(e) => updateBlock(block.id, { quoteText: e.target.value })}
                            />
                            <Input
                              placeholder="Author / Role"
                              value={block.quoteAuthor || ""}
                              onChange={(e) => updateBlock(block.id, { quoteAuthor: e.target.value })}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Rendered Component Preview */}
              {showPreview && (
                <div className="rounded-2xl border border-primary/40 bg-card/40 p-6 space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-primary">
                    Live Component Preview
                  </h3>
                  {selected.blocks.length === 0 ? (
                    <p className="text-xs text-muted-foreground">Add a component block above to preview it.</p>
                  ) : (
                    selected.blocks.map((block) => <WorkBlockRenderer key={block.id} block={block} />)
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Admin;
