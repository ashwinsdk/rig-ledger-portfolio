import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONFIG } from '../App'
import Logo from './icons/Logo'
import { MenuIcon, CloseIcon, DownloadIcon, GithubIcon } from './icons/Icons'

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { href: '#features', label: 'Features' },
        { href: '#gallery', label: 'Gallery' },
        { href: '#stats', label: 'Stats' },
        { href: '#changelog', label: 'Changelog' },
    ]

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'
                }`}
        >
            <nav
                className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-300 ${isScrolled ? 'translate-y-0' : 'translate-y-0'
                    }`}
                aria-label="Main navigation"
            >
                <div
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${isScrolled
                            ? 'bg-white/80 backdrop-blur-md shadow-glass'
                            : 'bg-transparent'
                        }`}
                    style={{
                        background: isScrolled
                            ? 'rgba(255, 255, 255, 0.85)'
                            : 'transparent',
                    }}
                >
                    {/* Logo */}
                    <a
                        href="#"
                        className="flex items-center gap-3 group"
                        aria-label="RigLedger Home"
                    >
                        <Logo className="w-10 h-10 transition-transform duration-200 group-hover:scale-110" />
                        <span className="font-semibold text-lg bg-gradient-brand bg-clip-text text-transparent">
                            RigLedger
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-gray-600 hover:text-primary-600 font-medium text-sm transition-colors duration-200"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Desktop CTAs */}
                    <div className="hidden md:flex items-center gap-3">
                        <a
                            href={CONFIG.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-primary-600 font-medium text-sm transition-colors duration-200"
                            aria-label="View on GitHub"
                        >
                            <GithubIcon className="w-5 h-5" />
                            <span>GitHub</span>
                        </a>
                        <a
                            href={CONFIG.apkUrl}
                            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-brand text-white font-medium text-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] ripple"
                            aria-label="Download APK"
                        >
                            <DownloadIcon className="w-4 h-4" />
                            <span>Download APK</span>
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-700 hover:text-primary-600 transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-expanded={isMobileMenuOpen}
                        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                    >
                        {isMobileMenuOpen ? (
                            <CloseIcon className="w-6 h-6" />
                        ) : (
                            <MenuIcon className="w-6 h-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="md:hidden mt-2 rounded-2xl bg-white/95 backdrop-blur-md shadow-glass-lg overflow-hidden"
                        >
                            <div className="py-4 px-4 space-y-1">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        className="block px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-primary-600 rounded-xl font-medium transition-colors"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.label}
                                    </a>
                                ))}
                                <hr className="my-3 border-gray-200" />
                                <a
                                    href={CONFIG.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-primary-600 rounded-xl font-medium transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <GithubIcon className="w-5 h-5" />
                                    <span>View on GitHub</span>
                                </a>
                                <a
                                    href={CONFIG.apkUrl}
                                    className="flex items-center justify-center gap-2 mx-2 mt-3 px-5 py-3 bg-gradient-brand text-white font-medium rounded-xl shadow-md"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <DownloadIcon className="w-5 h-5" />
                                    <span>Download APK</span>
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    )
}
