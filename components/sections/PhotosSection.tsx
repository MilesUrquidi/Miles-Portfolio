import InteractiveBentoGallery from "@/components/ui/InteractiveBentoGallery"
import FadeInOnScroll from "@/components/ui/FadeInOnScroll"
import { photos } from "@/lib/content"

export default function PhotosSection() {
  return (
    <FadeInOnScroll>
      <div className="px-6 max-w-2xl mx-auto">
        <hr className="border-t border-border mb-8" />
        <InteractiveBentoGallery photos={photos} />
      </div>
    </FadeInOnScroll>
  )
}
