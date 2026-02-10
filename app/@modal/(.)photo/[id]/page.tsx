"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PHOTOS } from "@/lib/photos";

export default function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);
  const photo = PHOTOS.find((p) => p.id === id);

  if (!photo) {
    return (
      <Dialog open={true} onOpenChange={() => router.back()}>
        <DialogContent className="max-w-md rounded-2xl p-0 overflow-hidden border-none shadow-2xl">
          <DialogHeader className="px-6 py-4 border-b bg-white">
            <DialogTitle className="text-xl font-bold text-slate-900 tracking-tight">
              Photo Not Found
            </DialogTitle>
          </DialogHeader>
          <div className="p-6 bg-white text-center">
            <p className="text-slate-700 font-medium">
              Sorry, we couldn’t find a photo with ID <strong>{id}</strong>.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={true} onOpenChange={() => router.back()}>
      <DialogContent className="max-w-md rounded-2xl p-0 overflow-hidden border-none shadow-2xl">
        <DialogHeader className="px-6 py-4 border-b bg-white">
          <DialogTitle className="text-xl font-bold text-slate-900 tracking-tight">
            {photo.title}
          </DialogTitle>
        </DialogHeader>
        <div className="bg-white p-6 flex flex-col items-center">
          <p className="text-slate-700 text-center font-medium pb-3">
            Here’s a preview of <strong>{photo.title}</strong>.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
