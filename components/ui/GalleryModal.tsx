"use client"
import { useState, type CSSProperties } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import type { Photo } from "@/types"

interface GalleryModalProps {
  selectedItem: Photo
  onClose: () => void
  setSelectedItem: (item: Photo) => void
  photos: Photo[]
}

export default function GalleryModal({ selectedItem, onClose, setSelectedItem, photos }: GalleryModalProps) {
  const [dockPosition, setDockPosition] = useState({ x: 0, y: 0 })

  return (
    <>
      <motion.div
        initial={{ scale: 0.98 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/20"
        onClick={onClose}
      >
        <div className="flex items-center justify-center w-full h-full p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedItem.id}
            className="relative bg-white rounded-2xl overflow-hidden shadow-2xl max-h-[70vh] max-w-[85vw] md:max-w-[50vw]"
            initial={{ y: 20, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1, transition: { type: "spring", stiffness: 500, damping: 30, mass: 0.5 } }}
            exit={{ y: 20, scale: 0.97, opacity: 0, transition: { duration: 0.15 } }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedItem.src}
              alt={selectedItem.alt}
              width={selectedItem.width}
              height={selectedItem.height}
              sizes="(min-width: 768px) 50vw, 85vw"
              loading="eager"
              // Size from the aspect ratio, so layout does not depend on which resolution loaded.
              className="block h-auto w-[min(85vw,calc(70vh*var(--ratio)))] md:w-[min(50vw,calc(70vh*var(--ratio)))]"
              style={{ "--ratio": selectedItem.width / selectedItem.height } as CSSProperties}
            />
            <motion.button
              className="absolute top-3 right-3 p-2 rounded-full bg-gray-200/90 text-gray-700 hover:bg-gray-300/90 backdrop-blur-sm shadow-sm"
              onClick={onClose}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </AnimatePresence>
        </div>
      </motion.div>

      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.1}
        initial={false}
        animate={{ x: dockPosition.x, y: dockPosition.y }}
        onDragEnd={(_, info) => setDockPosition((prev) => ({ x: prev.x + info.offset.x, y: prev.y + info.offset.y }))}
        className="fixed z-50 left-1/2 bottom-4 -translate-x-1/2 touch-none"
      >
        <motion.div className="relative rounded-xl bg-sky-400/20 backdrop-blur-xl border border-blue-400/30 shadow-lg cursor-grab active:cursor-grabbing">
          <div className="flex items-center -space-x-2 px-3 py-2">
            {photos.map((item, index) => (
              <motion.div
                key={item.id}
                onClick={(e) => { e.stopPropagation(); setSelectedItem(item) }}
                style={{ zIndex: selectedItem.id === item.id ? 30 : photos.length - index }}
                className={`relative group w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex-shrink-0 rounded-lg overflow-hidden cursor-pointer hover:z-20 ${selectedItem.id === item.id ? "ring-2 ring-white/70 shadow-lg" : "hover:ring-2 hover:ring-white/30"}`}
                initial={{ rotate: index % 2 === 0 ? -15 : 15 }}
                animate={{
                  scale: selectedItem.id === item.id ? 1.2 : 1,
                  rotate: selectedItem.id === item.id ? 0 : index % 2 === 0 ? -15 : 15,
                  y: selectedItem.id === item.id ? -8 : 0,
                }}
                whileHover={{ scale: 1.3, rotate: 0, y: -10, transition: { type: "spring", stiffness: 400, damping: 25 } }}
              >
                <Image src={item.src} alt={item.alt} fill sizes="48px" draggable={false} className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-white/20" />
                {selectedItem.id === item.id && (
                  <motion.div layoutId="activeGlow" className="absolute -inset-2 bg-white/20 blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </>
  )
}
