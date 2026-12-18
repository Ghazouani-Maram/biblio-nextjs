"use client";

import { useRouter } from "next/navigation";

export default function Retour() {
  const router = useRouter();

  return (
    <button className="btn btn-secondary me-2" onClick={() => router.back()}>
      Retour
    </button>
  );
}