import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { CONFIG } from '../App'
import {
    DownloadIcon,
    GithubIcon,
    ExternalLinkIcon,
    CopyIcon,
    CheckIcon,
    ChevronRightIcon
} from './icons/Icons'



const changelog = [
    {
        version: '1.0.5',
        date: '2026-01-01',
        changes: [
            'Fixed UI being hidden by mobile navigation bars with edge-to-edge display',
            'Fixed Google Drive error',
            'Updated About section developer GitHub contact',
            'Minor bug fixes',
        ],
    },
    {
        version: '1.0.4',
        date: '2026-01-01',
        changes: [
            'New portfolio website launch',
            'Enhanced app stability',
            'Performance optimizations',
            'Minor bug fixes',
        ],
    },
    {
        version: '1.0.3',
        date: '2025-12-31',
        changes: [
            'Added PDF export functionality',
            'Improved statistics visualization',
            'Bug fixes and performance improvements',
            'Enhanced backup/restore reliability',
        ],
    },
    {
        version: '1.0.1',
        date: '2025-12-30',
        changes: [
            'Added CSV export feature',
            'Improved multi-vehicle management',
            'UI/UX refinements',
            'Fixed date picker issues',
        ],
    },
    {
        version: '1.0.0',
        date: '2025-12-30',
        changes: [
            'Initial public release',
            'Core ledger management features',
            'Side ledger support',
            'Basic statistics dashboard',
        ],
    },
]

function ChangelogItem({ item, isExpanded, onToggle, index }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="border-l-2 border-primary-200 pl-6 relative"
        >
            {/* Timeline dot */}
            <div
                className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-primary-500 border-4 border-white shadow-sm"
                aria-hidden="true"
            />

            <button
                onClick={onToggle}
                className="w-full text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 rounded-lg"
                aria-expanded={isExpanded}
            >
                <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-lg font-semibold text-primary-600">
                        v{item.version}
                    </span>
                    <span className="text-sm text-gray-500">
                        {new Date(item.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                        })}
                    </span>
                    <ChevronRightIcon
                        className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''
                            }`}
                    />
                </div>
            </button>

            <AnimatePresence>
                {isExpanded && (
                    <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-2 overflow-hidden"
                    >
                        {item.changes.map((change, idx) => (
                            <li
                                key={idx}
                                className="flex items-start gap-2 text-gray-600"
                            >
                                <CheckIcon className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                <span className="text-sm">{change}</span>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

export default function Changelog() {
    const [expandedVersions, setExpandedVersions] = useState(['1.0.3'])
    const [copied, setCopied] = useState(false)
    const sectionRef = useRef(null)
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

    const toggleVersion = (version) => {
        setExpandedVersions((prev) =>
            prev.includes(version)
                ? prev.filter((v) => v !== version)
                : [...prev, version]
        )
    }

    const copyChangelog = async () => {
        const text = changelog
            .map((item) => `v${item.version} (${item.date})\n${item.changes.map((c) => `  - ${c}`).join('\n')}`)
            .join('\n\n')

        try {
            await navigator.clipboard.writeText(text)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            console.error('Failed to copy:', err)
        }
    }

    return (
        <section
            id="changelog"
            className="py-12 sm:py-20 lg:py-28 bg-white"
            aria-labelledby="changelog-heading"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
                    {/* Left Column - Version Card */}
                    <motion.div
                        ref={sectionRef}
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary-600 bg-primary-100 rounded-full">
                            Latest Release
                        </span>
                        <h2
                            id="changelog-heading"
                            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6"
                        >
                            Version <span className="gradient-text">{CONFIG.version}</span>
                        </h2>

                        {/* Version Card */}
                        <div className="bg-gradient-brand rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-white shadow-glass-lg">
                            <div className="flex items-center justify-between mb-4 sm:mb-6">
                                <div>
                                    <p className="text-white/70 text-xs sm:text-sm mb-1">Current Version</p>
                                    <p className="font-mono text-2xl sm:text-3xl font-bold">v{CONFIG.version}</p>
                                </div>
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/10 rounded-xl flex items-center justify-center">
                                    <DownloadIcon className="w-6 h-6 sm:w-8 sm:h-8" />
                                </div>
                            </div>

                            <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                                <a
                                    href={CONFIG.apkUrl}
                                    className="flex items-center justify-center gap-2 w-full py-3 bg-white text-primary-700 font-semibold rounded-xl hover:bg-gray-100 transition-colors ripple"
                                >
                                    <DownloadIcon className="w-5 h-5" />
                                    <span>Download APK</span>
                                </a>
                                <a
                                    href={CONFIG.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors"
                                >
                                    <GithubIcon className="w-5 h-5" />
                                    <span>View on GitHub</span>
                                </a>
                                <a
                                    href={CONFIG.releasesUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors"
                                >
                                    <ExternalLinkIcon className="w-5 h-5" />
                                    <span>All Releases</span>
                                </a>
                            </div>

                            <p className="text-white/60 text-xs text-center">
                                Requires Android 7.0 or higher
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Column - Changelog */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-semibold text-gray-900">Changelog</h3>
                            <button
                                onClick={copyChangelog}
                                className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                aria-label={copied ? 'Copied' : 'Copy changelog'}
                            >
                                {copied ? (
                                    <>
                                        <CheckIcon className="w-4 h-4 text-green-500" />
                                        <span className="text-green-600">Copied!</span>
                                    </>
                                ) : (
                                    <>
                                        <CopyIcon className="w-4 h-4" />
                                        <span>Copy</span>
                                    </>
                                )}
                            </button>
                        </div>

                        <div className="space-y-6">
                            {changelog.map((item, index) => (
                                <ChangelogItem
                                    key={item.version}
                                    item={item}
                                    index={index}
                                    isExpanded={expandedVersions.includes(item.version)}
                                    onToggle={() => toggleVersion(item.version)}
                                />
                            ))}
                        </div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.6 }}
                            className="mt-8 text-sm text-gray-500"
                        >
                            View complete release history on{' '}
                            <a
                                href={CONFIG.releasesUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary-600 hover:text-primary-700 underline"
                            >
                                GitHub Releases
                            </a>
                        </motion.p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
