"use client"
import { useEffect, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import GalleryModal from "@/components/ui/GalleryModal"
import type { Photo } from "@/types"

interface InteractiveBentoGalleryProps {
  photos: Photo[]
}

export default function InteractiveBentoGallery({ photos }: InteractiveBentoGalleryProps) {
  const [selectedItem, setSelectedItem] = useState<Photo | null>(null)
  const [items, setItems] = useState(photos)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    if (selectedItem) {
      document.body.classList.add("gallery-open")
    } else {
      document.body.classList.remove("gallery-open")
    }
    return () => document.body.classList.remove("gallery-open")
  }, [selectedItem])

  return (
    <AnimatePresence mode="wait">
      {selectedItem ? (
        <GalleryModal
          selectedItem={selectedItem}
          onClose={() => setSelectedItem(null)}
          setSelectedItem={setSelectedItem}
          photos={items}
        />
      ) : (
        <motion.div
          className="grid grid-cols-4 gap-2 auto-rows-[80px] md:gap-3 md:auto-rows-[130px]"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
        >
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              className={`relative overflow-hidden rounded-xl cursor-grab active:cursor-grabbing ${item.span}`}
              onClick={() => !isDragging && window.innerWidth >= 768 && setSelectedItem(item)}
              variants={{
                hidden: { y: 50, scale: 0.9, opacity: 0 },
                visible: { y: 0, scale: 1, opacity: 1, transition: { type: "spring", stiffness: 350, damping: 25, delay: index * 0.05 } },
              }}
              whileHover={{ scale: 1.02 }}
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.05}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={(_, info) => {
                setIsDragging(false)
                const moveDistance = info.offset.x + info.offset.y
                if (Math.abs(moveDistance) > 50) {
                  const newItems = [...items]
                  const draggedItem = newItems[index]
                  const targetIndex = moveDistance > 0 ? Math.min(index + 1, items.length - 1) : Math.max(index - 1, 0)
                  newItems.splice(index, 1)
                  newItems.splice(targetIndex, 0, draggedItem)
                  setItems(newItems)
                }
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={item.sizes}
                draggable={false}
                className="object-cover cursor-pointer"
                style={{ objectPosition: item.objectPosition }}
              />
              <motion.div
                className="absolute inset-0 flex flex-col justify-end p-2 sm:p-3 md:p-4"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
