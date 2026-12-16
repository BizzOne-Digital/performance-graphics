"use client";
import { ImageUp, LoaderCircle, Trash2, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import type { PublicFolder } from "@/lib/config";
import { IMAGE_ACCEPT, prepareImage } from "@/utils/compress-image";
import { cn } from "@/utils/cn";

type Props = {
  id: string;
  value: string;
  folder: PublicFolder;
  label: string;
  removable: boolean;
  invalid?: boolean;
  describedBy?: string;
  onChange: (url: string) => void;
};

/** XMLHttpRequest is used because fetch cannot report upload progress. */
function send(file: File, folder: string, onProgress: (percent: number) => void) {
  return new Promise<string>((resolve, reject) => {
    const body = new FormData();
    body.set("file", file);
    body.set("folder", folder);
    const request = new XMLHttpRequest();
    request.open("POST", "/api/upload");
    request.responseType = "json";
    request.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    request.onload = () => (request.response?.success ? resolve(request.response.url) : reject(new Error(request.response?.message ?? "The image could not be uploaded.")));
    request.onerror = () => reject(new Error("The upload was interrupted. Check your connection and try again."));
    request.send(body);
  });
}

/**
 * Uploads first, then hands back the new URL. The old image is deleted by the
 * server only after the surrounding form is saved.
 */
export function ImageUpload({ id, value, folder, label, removable, invalid, describedBy, onChange }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const busy = progress !== null;

  async function upload(file?: File) {
    if (!file || busy) return;
    setError("");
    setProgress(0);
    try {
      onChange(await send(await prepareImage(file), folder, setProgress));
      toast.success("Image uploaded. Save to publish it.");
    } catch (e) {
      setError((e as Error).message);
    }
    setProgress(null);
    if (input.current) input.current.value = "";
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); void upload(e.dataTransfer.files[0]); }}
      className={cn("rounded-md border border-dashed border-[#8b949e] p-3 transition-colors", dragging && "border-cyan-deep bg-cyan/10", invalid && "border-[#c4122f]")}
    >
      <input ref={input} type="file" accept={IMAGE_ACCEPT} className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => upload(e.target.files?.[0])} />
      <div className="flex flex-wrap items-center gap-4">
        {value ? (
          <CmsImage src={value} alt={`Current ${label.toLowerCase()}`} width={224} height={144} className={cn("h-28 w-44 rounded object-contain", label.includes("dark") ? "bg-ink p-3" : "bg-mist")} />
        ) : (
          <span aria-hidden className="grid h-28 w-44 place-items-center rounded bg-mist text-slate"><ImageUp className="size-8" /></span>
        )}
        <div className="min-w-52 flex-1">
          {busy ? (
            <div role="status">
              <p className="flex items-center gap-2 font-medium"><LoaderCircle aria-hidden className="size-5 animate-spin" />{progress < 100 ? `Uploading ${progress}%` : "Processing"}</p>
              <div className="mt-2 h-2 overflow-hidden rounded bg-line"><div className="h-full origin-left bg-cyan transition-transform" style={{ transform: `scaleX(${progress / 100})` }} /></div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2">
                <Button id={id} aria-label={value ? "Replace image" : "Choose image"} aria-describedby={describedBy} variant="outline" size="sm" onClick={() => input.current?.click()}><Upload aria-hidden className="size-4" />{value ? "Replace" : "Choose image"}</Button>
                {value && removable && <Button variant="ghost" size="sm" onClick={() => onChange("")}><Trash2 aria-hidden className="size-4" />Remove</Button>}
              </div>
              <p className="mt-2 text-sm text-slate">Drag an image here or browse. JPG, PNG, WebP or AVIF, up to 8 MB.</p>
            </>
          )}
          {error && <p role="alert" className="mt-2 text-sm font-medium text-[#b3122c]">{error}</p>}
        </div>
      </div>
    </div>
  );
}
