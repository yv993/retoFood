import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import GalleryGrid from "@/components/ui/GalleryGrid";
import { T } from "@/components/providers/LangProvider";
import { GALLERY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Burgers, fire and the kitchen, close up.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader title={<T k="gallery.title" />} subtitle={<T k="gallery.sub" />} />
      <section className="px-4 pb-20 sm:px-8 xl:px-14"><GalleryGrid images={GALLERY} variant="full" /></section>
    </>
  );
}
