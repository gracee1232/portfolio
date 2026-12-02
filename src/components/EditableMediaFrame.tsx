import React, { useRef, useState } from "react";
import { Upload, X } from "lucide-react";

interface EditableMediaFrameProps {
  src?: string;
  mediaType?: "image" | "video";
  label: string;
  aspectLabel?: string;
  instruction?: string;
  aspectRatio?: string;
  accept?: string;
  className?: string;
  darkSurface?: boolean;
  objectFit?: "cover" | "contain";
}

export const EditableMediaFrame: React.FC<EditableMediaFrameProps> = ({
  src = "",
  mediaType = "image",
  label,
  aspectLabel,
  instruction,
  aspectRatio = "4/5",
  accept = "image/*,video/*",
  className = "",
  darkSurface = false,
  objectFit = "cover",
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [localSrc, setLocalSrc] = useState<string>("");
  const [localType, setLocalType] = useState<"image" | "video">(mediaType);

  const activeSrc = localSrc || src;
  const activeType = localSrc ? localType : mediaType;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setLocalSrc(url);
    setLocalType(file.type.startsWith("video/") ? "video" : "image");
  };

  const clearPreview = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLocalSrc("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      className={`media-frame ${darkSurface ? "media-frame--dark" : ""} ${
        activeSrc ? "media-frame--filled" : ""
      } ${className}`}
      style={{ aspectRatio }}
    >
      {activeSrc ? (
        <>
          {activeType === "video" ? (
            <video
              src={activeSrc}
              autoPlay
              muted
              loop
              controls
              playsInline
              preload="metadata"
              className="media-frame__asset"
              style={{ objectFit }}
            />
          ) : (
            <img
              src={activeSrc}
              alt={label}
              className="media-frame__asset"
              style={{ objectFit }}
              loading="lazy"
            />
          )}
          {localSrc && (
            <button
              type="button"
              onClick={clearPreview}
              className="media-frame__clear"
              aria-label={`Remove preview for ${label}`}
              title="Remove local preview"
            >
              <X size={14} strokeWidth={1.5} />
            </button>
          )}
        </>
      ) : (
        <div className="media-frame__empty">
          {aspectLabel && (
            <span className="media-frame__ratio">{aspectLabel}</span>
          )}
          <span className="media-frame__label">{label}</span>
          {instruction && (
            <span className="media-frame__instruction">{instruction}</span>
          )}
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="media-frame__upload-btn"
          >
            <Upload size={12} strokeWidth={1.5} />
            <span>Upload Preview</span>
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="sr-only"
        aria-label={`Upload preview for ${label}`}
      />
    </div>
  );
};
