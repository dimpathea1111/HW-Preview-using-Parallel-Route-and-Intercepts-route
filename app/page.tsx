import React from "react";
import Link from "next/link";
import { PHOTOS } from "@/lib/photos";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-12 py-14">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide uppercase text-gray-900 mb-24">
           Preview using Parallel Route and Intercepts route Unlisted
        </h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {PHOTOS.map((photo) => (
          <Link key={photo.id} href={`/photo/${photo.id}`} scroll={false}>
            <div className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer">
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-64 sm:h-72 md:h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 w-full bg-black/40 text-white p-3 text-center text-sm font-medium backdrop-blur-sm">
                {photo.title}
              </div>
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
