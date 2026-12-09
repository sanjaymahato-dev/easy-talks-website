import { galleryVideos } from "@/data/videos";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { GalleryTabs } from "@/components/gallery/GalleryTabs";
import { VideoGallery } from "@/components/gallery/VideoGallery";
import { GalleryPlaceholder } from "@/components/gallery/GalleryPlaceholder";

export const metadata = pageMetadata({
  title: "Video Gallery",
  description: "Videos from Easy Talks public speaking and leadership training sessions in Nepal.",
  path: "/videos",
});

export default function VideosPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Watch the training in action"
        intro="Recordings from Easy Talks sessions, speeches and activities."
      >
        <GalleryTabs current="videos" />
      </PageHero>
      <section aria-label="Videos" className="py-16 lg:py-24">
        <Container>
          {galleryVideos.length > 0 ? <VideoGallery videos={galleryVideos} /> : <GalleryPlaceholder kind="videos" />}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}