import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronLeftIcon, ChevronRightIcon } from './icons/Icons'
import { screenshots, getPlaceholderScreenshot } from '../data/screenshots'

function GalleryCard({ screenshot, index, isCenter, onClick, reducedMotion }) {
    const [isHovered, setIsHovered] = useState(false)
    const [imgSrc, setImgSrc] = useState(screenshot.src)
    const [imgError, setImgError] = useState(false)

    useEffect(() => {
        // Reset on src change
        setImgError(false)
        setImgSrc(screenshot.src)
    }, [screenshot.src])

    const handleImageError = () => {
        setImgError(true)
        setImgSrc(getPlaceholderScreenshot(index))
    }

    return (
        <motion.div
            className="scroll-snap-center flex-shrink-0 px-2 md:px-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
                opacity: 1,
                scale: isCenter ? 1.05 : 0.95,
            }}
            transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <button
                onClick={() => onClick(screenshot)}
                className={`relative block rounded-2xl overflow-hidden transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-4 ${isCenter ? 'shadow-glass-lg' : 'shadow-card'
                    }`}
                style={{
                    width: 'clamp(160px, 40vw, 240px)',
                    boxShadow: isCenter
                        ? '0 25px 50px -12px rgba(37, 43, 73, 0.35)'
                        : '0 4px 20px rgba(37, 43, 73, 0.08)',
                }}
                aria-label={`View ${screenshot.title} screenshot`}
            >
                {/* Image */}
                <div className="aspect-[9/19.5] bg-gray-100">
                    <img
                        src={imgSrc}
                        alt={screenshot.alt}
                        className="w-full h-full object-cover transition-transform duration-300"
                        style={{
                            transform: isHovered && !reducedMotion ? 'scale(1.05)' : 'scale(1)',
                        }}
                        loading="lazy"
                        onError={handleImageError}
                    />
                </div>

                {/* Overlay with metadata */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered || isCenter ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <h3 className="text-white font-semibold text-sm mb-1">
                        {screenshot.title}
                    </h3>
                    <p className="text-white/80 text-xs line-clamp-2">
                        {screenshot.description}
                    </p>
                </motion.div>


            </button>
        </motion.div>
    )
}

export default function Gallery({ onImageClick, reducedMotion }) {
    const sectionRef = useRef(null)
    const scrollRef = useRef(null)
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
    const [centerIndex, setCenterIndex] = useState(0)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(true)

    const updateScrollState = useCallback(() => {
        if (!scrollRef.current) return

        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
        setCanScrollLeft(scrollLeft > 0)
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)

        // Calculate center card
        const cardWidth = 280 + 16 // card width + gap
        const newCenter = Math.round(scrollLeft / cardWidth)
        setCenterIndex(Math.min(newCenter, screenshots.length - 1))
    }, [])

    useEffect(() => {
        const scrollEl = scrollRef.current
        if (!scrollEl) return

        scrollEl.addEventListener('scroll', updateScrollState, { passive: true })
        updateScrollState()

        return () => scrollEl.removeEventListener('scroll', updateScrollState)
    }, [updateScrollState])

    const scroll = (direction) => {
        if (!scrollRef.current) return

        const cardWidth = 280 + 16
        const scrollAmount = direction === 'left' ? -cardWidth : cardWidth

        scrollRef.current.scrollBy({
            left: scrollAmount,
            behavior: reducedMotion ? 'auto' : 'smooth',
        })
    }

    const handleKeyDown = (e) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault()
            scroll('left')
        } else if (e.key === 'ArrowRight') {
            e.preventDefault()
            scroll('right')
        }
    }

    return (
        <section
            id="gallery"
            className="py-12 sm:py-16 lg:py-28 bg-white overflow-hidden"
            aria-labelledby="gallery-heading"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    ref={sectionRef}
                    initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: reducedMotion ? 0.1 : 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-8 sm:mb-12"
                >
                    <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 mb-3 sm:mb-4 text-xs sm:text-sm font-medium text-primary-600 bg-primary-100 rounded-full">
                        Gallery
                    </span>
                    <h2
                        id="gallery-heading"
                        className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-3 sm:mb-4"
                    >
                        See <span className="gradient-text">RigLedger</span> in Action
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-600">
                        Explore the intuitive interface designed for field professionals
                    </p>
                </motion.div>

                {/* Gallery Container */}
                <div className="relative">
                    {/* Navigation Buttons - Desktop */}
                    <button
                        onClick={() => scroll('left')}
                        disabled={!canScrollLeft}
                        className={`hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 items-center justify-center w-12 h-12 bg-white rounded-full shadow-lg transition-all duration-200 ${canScrollLeft
                            ? 'hover:bg-gray-50 hover:shadow-xl cursor-pointer'
                            : 'opacity-50 cursor-not-allowed'
                            }`}
                        aria-label="Scroll gallery left"
                    >
                        <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
                    </button>

                    <button
                        onClick={() => scroll('right')}
                        disabled={!canScrollRight}
                        className={`hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 items-center justify-center w-12 h-12 bg-white rounded-full shadow-lg transition-all duration-200 ${canScrollRight
                            ? 'hover:bg-gray-50 hover:shadow-xl cursor-pointer'
                            : 'opacity-50 cursor-not-allowed'
                            }`}
                        aria-label="Scroll gallery right"
                    >
                        <ChevronRightIcon className="w-6 h-6 text-gray-700" />
                    </button>

                    {/* Scrollable Gallery */}
                    <div
                        ref={scrollRef}
                        className="flex gap-4 overflow-x-auto scroll-snap-x pb-8 -mx-4 px-4 md:mx-0 md:px-12 scrollbar-hide"
                        style={{
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                        }}
                        onKeyDown={handleKeyDown}
                        tabIndex={0}
                        role="region"
                        aria-label="Screenshot gallery"
                    >
                        {screenshots.map((screenshot, index) => (
                            <GalleryCard
                                key={screenshot.id}
                                screenshot={screenshot}
                                index={index}
                                isCenter={index === centerIndex}
                                onClick={onImageClick}
                                reducedMotion={reducedMotion}
                            />
                        ))}
                    </div>

                    {/* Scroll Indicators - Mobile */}
                    <div className="flex justify-center gap-2 mt-4 md:hidden">
                        {screenshots.map((_, index) => (
                            <div
                                key={index}
                                className={`w-2 h-2 rounded-full transition-all duration-200 ${index === centerIndex
                                    ? 'bg-primary-500 w-6'
                                    : 'bg-gray-300'
                                    }`}
                                aria-hidden="true"
                            />
                        ))}
                    </div>
                </div>

                {/* Grid View - Desktop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="hidden lg:grid grid-cols-5 gap-4 mt-16"
                >
                    {screenshots.slice(0, 10).map((screenshot, index) => (
                        <button
                            key={screenshot.id}
                            onClick={() => onImageClick(screenshot)}
                            className="group relative aspect-[9/16] rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                            aria-label={`View ${screenshot.title} screenshot`}
                        >
                            <img
                                src={screenshot.src}
                                alt={screenshot.alt}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                loading="lazy"
                                onError={(e) => {
                                    e.target.src = getPlaceholderScreenshot(index)
                                }}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200 flex items-center justify-center">
                                <span className="text-white font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    {screenshot.title}
                                </span>
                            </div>
                        </button>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
