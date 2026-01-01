import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
    BookOpenIcon,
    TruckIcon,
    SplitIcon,
    ChartBarIcon,
    DocumentIcon,
    CloudIcon
} from './icons/Icons'

const features = [
    {
        icon: BookOpenIcon,
        title: 'Ledger Management',
        description: 'Comprehensive daily drilling logs with full CRUD operations',
        color: 'bg-primary-100 text-primary-600',
    },
    {
        icon: TruckIcon,
        title: 'Multi-Vehicle Support',
        description: 'Manage separate ledgers for each drilling vehicle',
        color: 'bg-blue-100 text-blue-600',
    },
    {
        icon: SplitIcon,
        title: 'Side Ledger',
        description: 'Track secondary operations and additional expenses',
        color: 'bg-green-100 text-green-600',
    },
    {
        icon: ChartBarIcon,
        title: 'Statistics Dashboard',
        description: 'Visual analytics with charts for drilling metrics',
        color: 'bg-amber-100 text-amber-600',
    },
    {
        icon: DocumentIcon,
        title: 'CSV & PDF Export',
        description: 'Generate professional reports in multiple formats',
        color: 'bg-purple-100 text-purple-600',
    },
    {
        icon: CloudIcon,
        title: 'Backup & Restore',
        description: 'Secure local backups to protect your data',
        color: 'bg-rose-100 text-rose-600',
    },
]

function FeatureCard({ feature, index, reducedMotion }) {
    const cardRef = useRef(null)
    const isInView = useInView(cardRef, { once: true, margin: '-50px' })

    const handleMouseMove = (e) => {
        if (reducedMotion) return

        const card = e.currentTarget
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = (y - centerY) / 20
        const rotateY = (centerX - x) / 20

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`
    }

    const handleMouseLeave = (e) => {
        e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)'
    }

    return (
        <motion.article
            ref={cardRef}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
                duration: reducedMotion ? 0.1 : 0.5,
                delay: reducedMotion ? 0 : index * 0.1,
                ease: 'easeOut',
            }}
            className="group"
        >
            <div
                className="relative h-full p-6 bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-200 cursor-default"
                style={{ transformStyle: 'preserve-3d' }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                role="article"
                aria-labelledby={`feature-title-${index}`}
            >
                {/* Icon */}
                <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.color} mb-4 transition-transform duration-200 group-hover:scale-110`}
                >
                    <feature.icon className="w-6 h-6" aria-hidden="true" />
                </div>

                {/* Content */}
                <h3
                    id={`feature-title-${index}`}
                    className="text-lg font-semibold text-gray-900 mb-2"
                >
                    {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                </p>

                {/* Subtle gradient border on hover */}
                <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                        background: 'linear-gradient(90deg, #252B49, #315D9A, #618DCE)',
                        padding: '2px',
                        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        maskComposite: 'exclude',
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                    }}
                    aria-hidden="true"
                />
            </div>
        </motion.article>
    )
}

export default function Features({ reducedMotion }) {
    const sectionRef = useRef(null)
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

    return (
        <section
            id="features"
            className="py-12 sm:py-16 lg:py-28 bg-gray-50"
            aria-labelledby="features-heading"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    ref={sectionRef}
                    initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: reducedMotion ? 0.1 : 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-10 sm:mb-16"
                >
                    <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 mb-3 sm:mb-4 text-xs sm:text-sm font-medium text-primary-600 bg-primary-100 rounded-full">
                        Features
                    </span>
                    <h2
                        id="features-heading"
                        className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-3 sm:mb-4"
                    >
                        Everything You Need for{' '}
                        <span className="gradient-text">Drilling Management</span>
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-600">
                        Built for professionals who demand precision and reliability in their daily operations
                    </p>
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard
                            key={feature.title}
                            feature={feature}
                            index={index}
                            reducedMotion={reducedMotion}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
