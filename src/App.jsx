import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Stats from './components/Stats'
import Changelog from './components/Changelog'
import Footer from './components/Footer'
import Lightbox from './components/Lightbox'

// Configuration - Update these URLs with your actual links
export const CONFIG = {
    apkUrl: 'https://github.com/ashwinsdk/rig-ledger/releases/download/v1.0.5/rig-ledger-v1.0.5.apk',
    repoUrl: 'https://github.com/ashwinsdk/rig-ledger',
    releasesUrl: 'https://github.com/ashwinsdk/rig-ledger/releases',
    version: '1.0.5',
}

function App() {
    const [lightboxImage, setLightboxImage] = useState(null)
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

    useEffect(() => {
        // Check for reduced motion preference
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
        setPrefersReducedMotion(mediaQuery.matches)

        const handleChange = (e) => setPrefersReducedMotion(e.matches)
        mediaQuery.addEventListener('change', handleChange)
        return () => mediaQuery.removeEventListener('change', handleChange)
    }, [])

    const openLightbox = (image) => setLightboxImage(image)
    const closeLightbox = () => setLightboxImage(null)

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Skip link for accessibility */}
            <a href="#main-content" className="skip-link">
                Skip to main content
            </a>

            <Navigation />

            <main id="main-content">
                <Hero reducedMotion={prefersReducedMotion} />
                <Features reducedMotion={prefersReducedMotion} />
                <Gallery
                    onImageClick={openLightbox}
                    reducedMotion={prefersReducedMotion}
                />
                <Stats reducedMotion={prefersReducedMotion} />
                <Changelog />
            </main>

            <Footer />

            {/* Lightbox modal */}
            <AnimatePresence>
                {lightboxImage && (
                    <Lightbox
                        image={lightboxImage}
                        onClose={closeLightbox}
                        reducedMotion={prefersReducedMotion}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}

export default App
