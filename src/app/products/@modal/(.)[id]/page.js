// src/app/products/@modal/(.)[id]/page.jsx
"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
function sanitizeId(rawId) {
  if (!rawId) return "";
  return String(rawId).replace(/^(?:\(\.\))+/g, "");
}

export default function ProductQuickViewModal({ params }) {
  const router = useRouter();
  const { id: slug } = use(params);
  const id = sanitizeId(slug);

  const closeModal = () => router.back();

  return (
    <div
      onClick={closeModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-neutral-900">
            Product #{id} Quick View
          </h2>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close modal"
            className="rounded-lg px-2 py-1 text-sm text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          >
            ✕
          </button>
        </div>

        <p className="mt-3 text-sm text-neutral-600">
          Opened via intercepting route{" "}
          <code className="font-mono">(.)[id]</code>. Refresh the page to open
          the full <code className="font-mono">/products/{id}</code> page.
        </p>
      </div>
    </div>
  );
}
