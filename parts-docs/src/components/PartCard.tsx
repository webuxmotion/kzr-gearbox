"use client";

import Image from "next/image";
import { Part, PartVersion } from "@/types/part";
import { useState } from "react";

interface PartCardProps {
  part: Part;
}

export function PartCard({ part }: PartCardProps) {
  const [imageError, setImageError] = useState(false);
  const [selectedVersionIndex, setSelectedVersionIndex] = useState(part.versions.length - 1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentVersion: PartVersion | undefined = part.versions[selectedVersionIndex];
  const images = currentVersion?.images || [];
  const hasMultipleImages = images.length > 1;

  const fileLabels: Record<string, string> = {
    stl: "STL",
    gcode: "GCODE",
    "3mf": "3MF",
  };

  return (
    <>
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-gray-100 group">
        {images.length > 0 && !imageError ? (
          <Image
            src={images[currentImageIndex]}
            alt={part.name}
            fill
            className="object-contain p-2 cursor-pointer"
            onClick={() => setLightboxOpen(true)}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <svg
              className="w-16 h-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
        {hasMultipleImages && (
          <>
            <button
              onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-1 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    idx === currentImageIndex ? "bg-blue-600" : "bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          {part.category && (
            <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
              {part.category}
            </span>
          )}
          {currentVersion && (
            <select
              value={selectedVersionIndex}
              onChange={(e) => {
                setSelectedVersionIndex(Number(e.target.value));
                setCurrentImageIndex(0);
                setImageError(false);
              }}
              className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded border-none cursor-pointer"
            >
              {part.versions.map((v, idx) => (
                <option key={v.version} value={idx}>
                  {v.version}
                </option>
              ))}
            </select>
          )}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{part.name}</h3>
        <p className="text-sm text-gray-500 font-mono mb-2">{part.filename}_{currentVersion?.version.replace(/\./g, "-")}</p>
        <p className="text-sm text-gray-600 mb-3">{part.description}</p>

        {currentVersion && (
          <div className="flex flex-wrap gap-2">
            {currentVersion.drawing && (
              <a
                href={currentVersion.drawing}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:text-blue-800 bg-blue-50 rounded"
              >
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
                PDF
              </a>
            )}
            {Object.entries(currentVersion.files).map(([type, url]) =>
              url ? (
                <a
                  key={type}
                  href={url}
                  download
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs text-green-600 hover:text-green-800 bg-green-50 rounded"
                >
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  {fileLabels[type] || type.toUpperCase()}
                </a>
              ) : null
            )}
          </div>
        )}
      </div>
    </div>

    {/* Lightbox Modal */}
    {lightboxOpen && images.length > 0 && (
      <div
        className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
        onClick={() => setLightboxOpen(false)}
      >
        {/* Close button */}
        <button
          onClick={() => setLightboxOpen(false)}
          className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image counter */}
        {hasMultipleImages && (
          <div className="absolute top-4 left-4 text-white text-sm">
            {currentImageIndex + 1} / {images.length}
          </div>
        )}

        {/* Previous button */}
        {hasMultipleImages && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Main image */}
        <div
          className="relative w-full h-full max-w-5xl max-h-[85vh] mx-16"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={images[currentImageIndex]}
            alt={part.name}
            fill
            className="object-contain"
          />
        </div>

        {/* Next button */}
        {hasMultipleImages && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* Dot indicators */}
        {hasMultipleImages && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(idx);
                }}
                className={`w-3 h-3 rounded-full transition-colors ${
                  idx === currentImageIndex ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    )}
    </>
  );
}
