import { galleryPhotos } from "@/data/gallery";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { GalleryTabs } from "@/components/gallery/GalleryTabs";
import { PhotoGallery } from "@/components/gallery/PhotoGallery";
import { GalleryPlaceholder } from "@/components/gallery/GalleryPlaceholder";

export const metadata = pageMetadata({
  title: "Photo Gallery",
  description: "Photos from Easy Talks public speaking and leadership training sessions in Nepal.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments from the stage"
        intro="Stage sessions, group activities and leadership training from Easy Talks classes."
      >
        <GalleryTabs current="photos" />
      </PageHero>
      <section aria-label="Photos" className="py-16 lg:py-24">
        <Container>
          {galleryPhotos.length > 0 ? <PhotoGallery photos={galleryPhotos} /> : <GalleryPlaceholder kind="photos" />}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}