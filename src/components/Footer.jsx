import { CONFIG } from '../App'
import Logo from './icons/Logo'
import { GithubIcon, ExternalLinkIcon } from './icons/Icons'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    const links = [
        { label: 'Features', href: '#features' },
        { label: 'Gallery', href: '#gallery' },
        { label: 'Statistics', href: '#stats' },
        { label: 'Changelog', href: '#changelog' },
    ]

    const externalLinks = [
        { label: 'GitHub', href: CONFIG.repoUrl, icon: GithubIcon },
        { label: 'Releases', href: CONFIG.releasesUrl, icon: ExternalLinkIcon },
    ]

    return (
        <footer className="bg-gray-900 text-white py-8 sm:py-12 lg:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <a href="#" className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 group">
                            {/* <Logo className="w-8 h-8 sm:w-10 sm:h-10 transition-transform group-hover:scale-110" /> */}

                            <span className="font-semibold text-lg sm:text-xl">RigLedger</span>
                        </a>
                        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                            Professional drilling ledger management app for Android.
                            Track feet, manage vehicles, and generate reports with ease.
                        </p>
                        <a
                            href={CONFIG.apkUrl}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors"
                        >
                            Download v{CONFIG.version}
                        </a>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-3">
                            {links.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-gray-400 hover:text-white text-sm transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* External Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Resources</h3>
                        <ul className="space-y-3">
                            {externalLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors group"
                                    >
                                        <link.icon className="w-4 h-4" />
                                        <span>{link.label}</span>
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a
                                    href={CONFIG.apkUrl}
                                    className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    <ExternalLinkIcon className="w-4 h-4" />
                                    <span>Download APK</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 mt-6 sm:mt-10 pt-6 sm:pt-8">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
                        <p className="text-gray-500 text-xs sm:text-sm">
                            © {currentYear} RigLedger. All rights reserved.
                        </p>
                        <div className="flex items-center gap-4">
                            <a
                                href={CONFIG.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-500 hover:text-white transition-colors"
                                aria-label="View source on GitHub"
                            >
                                <GithubIcon className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Tech Stack */}
                <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-800/50">
                    <p className="text-gray-600 text-xs text-center">
                        Built with React + Vite + Tailwind CSS + Framer Motion
                    </p>
                </div>
            </div>
        </footer>
    )
}
