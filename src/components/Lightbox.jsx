import { useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { CloseIcon, ChevronLeftIcon, ChevronRightIcon } from './icons/Icons'
import { screenshots, getPlaceholderScreenshot } from '../data/screenshots'

export default function Lightbox({ image, onClose, reducedMotion }) {
    const currentIndex = screenshots.findIndex((s) => s.id === image.id)

    const handlePrev = useCallback(() => {
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : screenshots.length - 1
        // We need to trigger a state change in parent - for now just close
        // In a real implementation, you'd pass a setImage function
    }, [currentIndex])

    const handleNext = useCallback(() => {
        const nextIndex = currentIndex < screenshots.length - 1 ? currentIndex + 1 : 0
        // In a real implementation, you'd pass a setImage function
    }, [currentIndex])

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            switch (e.key) {
                case 'Escape':
                    onClose()
                    break
                case 'ArrowLeft':
                    handlePrev()
                    break
                case 'ArrowRight':
                    handleNext()
                    break
                default:
                    break
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        document.body.style.overflow = 'hidden'

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = ''
        }
    }, [onClose, handlePrev, handleNext])

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={`Viewing ${image.title} screenshot`}
        >
            {/* Close button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Close lightbox"
            >
                <CloseIcon className="w-6 h-6" />
            </button>

            {/* Navigation buttons */}
            <button
                onClick={(e) => {
                    e.stopPropagation()
                    handlePrev()
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white hidden md:block"
                aria-label="Previous screenshot"
            >
                <ChevronLeftIcon className="w-6 h-6" />
            </button>

            <button
                onClick={(e) => {
                    e.stopPropagation()
                    handleNext()
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white hidden md:block"
                aria-label="Next screenshot"
            >
                <ChevronRightIcon className="w-6 h-6" />
            </button>

            {/* Image container */}
            <motion.div
                initial={{ scale: reducedMotion ? 1 : 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: reducedMotion ? 1 : 0.9, opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
                className="relative max-w-sm w-full"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Android Phone frame */}
                <div className="relative bg-gray-900 rounded-[1.5rem] p-1.5 shadow-2xl mx-auto" style={{ maxWidth: '320px' }}>
                    {/* Android status bar */}
                    <div className="absolute top-2 left-0 right-0 h-5 flex items-center justify-between px-4 z-10">
                        {/* <div className="w-2 h-2 rounded-full bg-gray-700" />
                        <div className="flex items-center gap-1">
                            <div className="w-3 h-2 rounded-sm bg-gray-700" />
                            <div className="w-3 h-2 rounded-sm bg-gray-700" />
                            <div className="w-4 h-2 rounded-sm bg-gray-700" />
                        </div> */}
                    </div>

                    {/* Screen */}
                    <div className="rounded-[1.25rem] overflow-hidden bg-gray-100 aspect-[9/20]">
                        <img
                            src={image.src}
                            alt={image.alt}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.target.src = getPlaceholderScreenshot(currentIndex)
                            }}
                        />
                    </div>

                    {/* Android navigation bar */}
                    {/* <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex items-center gap-6">
                        <div className="w-3.5 h-3.5 border-2 border-gray-600 rounded-sm" />
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-600" />
                        <div className="w-0 h-0 border-l-[7px] border-l-gray-600 border-y-[5px] border-y-transparent" />
                    </div> */}
                </div>

                {/* Image info */}
                <div className="text-center mt-6">
                    <h3 className="text-white text-xl font-semibold mb-2">
                        {image.title}
                    </h3>
                    <p className="text-white/70 text-sm">
                        {image.description}
                    </p>
                    <p className="text-white/40 text-xs mt-2">
                        {currentIndex + 1} of {screenshots.length} • Press ESC to close
                    </p>
                </div>
            </motion.div>

            {/* Mobile swipe hint */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-sm md:hidden">
                Tap outside to close
            </div>
        </motion.div>
    )
}
