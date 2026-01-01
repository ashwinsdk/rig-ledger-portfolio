import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { CONFIG } from '../App'
import { DownloadIcon, GithubIcon, ArrowDownIcon, PlayIcon, PauseIcon } from './icons/Icons'
import { screenshots } from '../data/screenshots'

export default function Hero({ reducedMotion }) {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [isPlaying, setIsPlaying] = useState(true)

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % screenshots.length)
    }, [])

    useEffect(() => {
        if (!isPlaying || reducedMotion) return

        const interval = setInterval(nextSlide, 3000)
        return () => clearInterval(interval)
    }, [isPlaying, nextSlide, reducedMotion])

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: reducedMotion ? 0 : 0.15,
                delayChildren: reducedMotion ? 0 : 0.2,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: reducedMotion ? 0 : 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: reducedMotion ? 0.1 : 0.6, ease: 'easeOut' },
        },
    }

    return (
        <section className="relative min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 overflow-hidden">
            {/* Background gradient band */}
            <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                aria-hidden="true"
            >
                <div
                    className="absolute top-0 left-0 right-0 h-[70%] opacity-[0.08]"
                    style={{
                        background: 'linear-gradient(135deg, #252B49 0%, #315D9A 50%, #618DCE 100%)',
                    }}
                />
                <div
                    className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-[0.05] blur-3xl"
                    style={{
                        background: 'linear-gradient(180deg, #315D9A, #618DCE)',
                    }}
                />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
                    {/* Content */}
                    <motion.div
                        className="text-center lg:text-left order-2 lg:order-1"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div variants={itemVariants}>
                            <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-primary-600 bg-primary-100 rounded-full">
                                Version {CONFIG.version} Available
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-4 sm:mb-6"
                        >
                            Professional{' '}
                            <span className="gradient-text">Drilling Ledger</span>{' '}
                            Management
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0"
                        >
                            Track feet drilled, manage multiple vehicles, generate reports, and keep your drilling operations organized with precision.
                        </motion.p>

                        <motion.div
                            variants={itemVariants}
                            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
                        >
                            <a
                                href={CONFIG.apkUrl}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-gradient-brand text-white font-semibold text-base sm:text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] ripple group"
                                aria-label="Download RigLedger APK"
                            >
                                <DownloadIcon className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
                                <span>Download APK</span>
                            </a>
                            <a
                                href={CONFIG.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-white text-gray-800 font-semibold text-base sm:text-lg rounded-xl shadow-md border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-200 group"
                                aria-label="View source code on GitHub"
                            >
                                <GithubIcon className="w-5 h-5" />
                                <span>View Repository</span>
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Phone Mockup with Slideshow */}
                    <motion.div
                        className="relative order-1 lg:order-2 flex justify-center mb-4 lg:mb-0"
                        initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: reducedMotion ? 0.1 : 0.8, delay: reducedMotion ? 0 : 0.3 }}
                    >
                        <div
                            className="phone-mockup"
                            onMouseEnter={() => setIsPlaying(false)}
                            onMouseLeave={() => setIsPlaying(true)}
                            onFocus={() => setIsPlaying(false)}
                            onBlur={() => setIsPlaying(true)}
                        >
                            {/* Android Phone frame */}
                            <div className="android-phone-frame w-[220px] sm:w-[280px] lg:w-[320px] animate-float">
                                {/* Android status bar area */}
                                <div className="absolute top-1.5 sm:top-2 left-0 right-0 h-5 sm:h-6 flex items-center justify-between px-3 sm:px-4 z-10">
                                    <div className="flex items-center gap-1">
                                        <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-gray-600" />
                                    </div>
                                    <div className="flex items-center gap-0.5 sm:gap-1">
                                        <div className="w-2.5 sm:w-3 h-1.5 sm:h-2 rounded-sm bg-gray-600" />
                                        <div className="w-2.5 sm:w-3 h-1.5 sm:h-2 rounded-sm bg-gray-600" />
                                        <div className="w-3 sm:w-4 h-1.5 sm:h-2 rounded-sm bg-gray-600" />
                                    </div>
                                </div>

                                {/* Screen */}
                                <div className="android-phone-screen aspect-[9/20] relative bg-gray-100">
                                    {screenshots.map((screenshot, index) => (
                                        <motion.img
                                            key={screenshot.id}
                                            src={screenshot.src}
                                            alt={screenshot.alt}
                                            className="absolute inset-0 w-full h-full object-cover"
                                            initial={false}
                                            animate={{
                                                opacity: currentSlide === index ? 1 : 0,
                                                scale: currentSlide === index ? 1 : 1.05,
                                            }}
                                            transition={{ duration: reducedMotion ? 0.1 : 0.5 }}
                                        />
                                    ))}

                                    {/* Placeholder when no images */}
                                    {screenshots.length === 0 && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-brand">
                                            <span className="text-white font-medium">App Screenshot</span>
                                        </div>
                                    )}
                                </div>

                                {/* Android navigation bar */}
                                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex items-center gap-6">
                                    <div className="w-4 h-4 border-2 border-gray-600 rounded-sm" />
                                    <div className="w-4 h-4 rounded-full border-2 border-gray-600" />
                                    <div className="w-0 h-0 border-l-[8px] border-l-gray-600 border-y-[6px] border-y-transparent" />
                                </div>
                            </div>

                            {/* Play/Pause button */}
                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="absolute -bottom-4 left-1/2 -translate-x-1/2 p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
                                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                            >
                                {isPlaying ? (
                                    <PauseIcon className="w-4 h-4 text-primary-600" />
                                ) : (
                                    <PlayIcon className="w-4 h-4 text-primary-600" />
                                )}
                            </button>

                            {/* Slide indicators */}
                            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
                                {screenshots.slice(0, 5).map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSlide(index)}
                                        className={`w-2 h-2 rounded-full transition-all duration-200 ${currentSlide === index
                                            ? 'bg-primary-500 w-6'
                                            : 'bg-gray-300 hover:bg-gray-400'
                                            }`}
                                        aria-label={`Go to slide ${index + 1}`}
                                        aria-current={currentSlide === index ? 'true' : 'false'}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                >
                    <a
                        href="#features"
                        className="flex flex-col items-center gap-2 text-gray-400 hover:text-primary-500 transition-colors"
                        aria-label="Scroll to features"
                    >
                        {/* <span className="text-sm font-medium">Explore</span>
                        <ArrowDownIcon className="w-5 h-5 animate-bounce" /> */}
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
