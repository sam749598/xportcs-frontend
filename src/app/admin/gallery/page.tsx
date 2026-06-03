"use client";
import { useState, useEffect, useRef } from "react";
import { Plus, Trash2, Upload, Youtube, X, Image as ImageIcon } from "lucide-react";
import { gallery, type GalleryItem } from "@/lib/api";
import { getYouTubeThumbnail, cn } from "@/lib/utils";
import toast from "react-hot-toast";

export default function AdminGalleryPage() {
  const [items, setItems]       = useState<GalleryItem[]>([]);
  const [loading, setLoading]   = useState(true);
  const [uploading, setUploading] = useState(false);
  const [ytUrl, setYtUrl]       = useState("");
  const [ytCaption, setYtCaption] = useState("");
  const [addingYt, setAddingYt] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () => {
    gallery.adminAll()
      .then((r) => setItems(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        await gallery.uploadImage(file);
      }
      toast.success(`${files.length} image(s) uploaded`);
      load();
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleAddVideo = async () => {
    if (!ytUrl.trim()) return;
    setAddingYt(true);
    try {
      await gallery.addVideo(ytUrl.trim(), ytCaption || undefined);
      toast.success("Video added");
      setYtUrl(""); setYtCaption("");
      load();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to add video");
    } finally {
      setAddingYt(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    try {
      await gallery.delete(id);
      toast.success("Deleted");
      load();
    } catch { toast.error("Delete failed"); }
  };

  const images = items.filter((i) => i.type === "IMAGE");
  const videos = items.filter((i) => i.type === "VIDEO");

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-navy-900" style={{ fontFamily: "var(--font-playfair)" }}>Gallery</h1>
        <p className="text-sm text-gray-500 mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>
          {images.length} images · {videos.length} videos
        </p>
      </div>

      {/* Upload actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {/* Image upload */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-md bg-purple-50 flex items-center justify-center">
              <Upload className="w-4 h-4 text-purple-500" />
            </div>
            <h3 className="text-sm font-semibold text-navy-800" style={{ fontFamily: "var(--font-dm-sans)" }}>Upload Images</h3>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileUpload}
          />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className={cn(
              "w-full border-2 border-dashed border-gray-200 rounded-md py-8 flex flex-col items-center gap-2 transition-colors",
              uploading ? "opacity-50" : "hover:border-gold-300 cursor-pointer"
            )}
          >
            {uploading ? (
              <div className="w-5 h-5 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <ImageIcon className="w-6 h-6 text-gray-300" strokeWidth={1} />
            )}
            <span className="text-xs text-gray-400" style={{ fontFamily: "var(--font-dm-sans)" }}>
              {uploading ? "Uploading..." : "Click to select images (JPEG, PNG, WebP)"}
            </span>
          </button>
        </div>

        {/* YouTube URL */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-md bg-red-50 flex items-center justify-center">
              <Youtube className="w-4 h-4 text-red-500" />
            </div>
            <h3 className="text-sm font-semibold text-navy-800" style={{ fontFamily: "var(--font-dm-sans)" }}>Add YouTube Video</h3>
          </div>
          <div className="space-y-3">
            <div>
              <label className="label">YouTube URL</label>
              <input
                className="input text-sm"
                value={ytUrl}
                onChange={(e) => setYtUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
              />
            </div>
            <div>
              <label className="label">Caption (optional)</label>
              <input
                className="input text-sm"
                value={ytCaption}
                onChange={(e) => setYtCaption(e.target.value)}
                placeholder="Video description"
              />
            </div>
            <button
              onClick={handleAddVideo}
              disabled={addingYt || !ytUrl.trim()}
              className="btn-navy w-full justify-center text-xs py-2.5"
            >
              {addingYt ? "Adding…" : <><Plus className="w-3.5 h-3.5" /> Add Video</>}
            </button>
          </div>
        </div>
      </div>

      {/* Gallery grid */}
      {loading ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-square bg-gray-100 rounded-md animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg border border-gray-100">
          <ImageIcon className="w-10 h-10 text-gray-200 mx-auto mb-3" strokeWidth={1} />
          <p className="text-sm text-gray-400" style={{ fontFamily: "var(--font-dm-sans)" }}>No gallery items yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {items.map((item) => (
            <div key={item.id} className="group relative aspect-square rounded-md overflow-hidden bg-gray-100 border border-gray-200">
              {item.type === "IMAGE" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt={item.altText || item.caption || "Gallery"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative w-full h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getYouTubeThumbnail(item.url)}
                    alt={item.caption || "Video"}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Youtube className="w-8 h-8 text-white" />
                  </div>
                </div>
              )}
              {/* Caption overlay */}
              {item.caption && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-[10px] leading-tight" style={{ fontFamily: "var(--font-dm-sans)" }}>
                    {item.caption}
                  </p>
                </div>
              )}
              {/* Delete button */}
              <button
                onClick={() => handleDelete(item.id)}
                className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
