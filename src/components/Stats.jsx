import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

// Sample data with category colors
const categoryData = [
    { name: 'Diesel', value: 12450, color: '#F59E0B' },
    { name: 'PVC', value: 8320, color: '#3B82F6' },
    { name: 'Bit', value: 5680, color: '#10B981' },
    { name: 'Hammer', value: 3250, color: '#8B4513' },
]

const statsData = [
    { label: 'Total Feet', value: 29700, suffix: ' ft', color: 'text-primary-600' },
    { label: 'Total Amount', value: 485000, prefix: '₹', color: 'text-green-600' },
    { label: 'Received', value: 412500, prefix: '₹', color: 'text-blue-600' },
    { label: 'Pending', value: 72500, prefix: '₹', color: 'text-amber-600' },
]

function AnimatedCounter({ value, prefix = '', suffix = '', duration = 2, reducedMotion }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    useEffect(() => {
        if (!isInView) return
        if (reducedMotion) {
            setCount(value)
            return
        }

        let startTime
        let animationFrame

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)

            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3)

            setCount(Math.floor(easeOut * value))

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate)
            }
        }

        animationFrame = requestAnimationFrame(animate)

        return () => {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame)
            }
        }
    }, [value, duration, isInView, reducedMotion])

    const formatNumber = (num) => {
        return num.toLocaleString('en-IN')
    }

    return (
        <span ref={ref} className="font-mono">
            {prefix}{formatNumber(count)}{suffix}
        </span>
    )
}

function StatCard({ stat, index, reducedMotion }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
                duration: reducedMotion ? 0.1 : 0.5,
                delay: reducedMotion ? 0 : index * 0.1
            }}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-6 shadow-card hover:shadow-card-hover transition-shadow duration-200"
        >
            <p className="text-xs sm:text-sm font-medium text-gray-500 mb-1 sm:mb-2">{stat.label}</p>
            <p className={`text-lg sm:text-2xl lg:text-3xl font-bold ${stat.color}`}>
                <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    reducedMotion={reducedMotion}
                />
            </p>
        </motion.div>
    )
}

function CustomTooltip({ active, payload }) {
    if (active && payload && payload.length) {
        const data = payload[0].payload
        return (
            <div className="bg-white rounded-lg shadow-lg px-4 py-3 border border-gray-100">
                <p className="font-semibold text-gray-900">{data.name}</p>
                <p className="text-gray-600">
                    {data.value.toLocaleString('en-IN')} ft
                </p>
            </div>
        )
    }
    return null
}

function CustomLegend({ payload }) {
    return (
        <ul className="flex flex-wrap justify-center gap-4 mt-4">
            {payload.map((entry, index) => (
                <li key={`legend-${index}`} className="flex items-center gap-2">
                    <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: entry.color }}
                        aria-hidden="true"
                    />
                    <span className="text-sm text-gray-600">{entry.value}</span>
                </li>
            ))}
        </ul>
    )
}

export default function Stats({ reducedMotion }) {
    const sectionRef = useRef(null)
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

    return (
        <section
            id="stats"
            className="py-12 sm:py-16 lg:py-28 bg-gray-50"
            aria-labelledby="stats-heading"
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
                        Statistics
                    </span>
                    <h2
                        id="stats-heading"
                        className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-3 sm:mb-4"
                    >
                        Powerful <span className="gradient-text">Analytics</span> at Your Fingertips
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-600">
                        Track drilling metrics with beautiful visualizations and real-time summaries
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8 sm:mb-12">
                    {statsData.map((stat, index) => (
                        <StatCard
                            key={stat.label}
                            stat={stat}
                            index={index}
                            reducedMotion={reducedMotion}
                        />
                    ))}
                </div>

                {/* Chart Section */}
                <motion.div
                    initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: reducedMotion ? 0.1 : 0.6, delay: reducedMotion ? 0 : 0.4 }}
                    className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-card"
                >
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6 text-center">
                        Feet by Category
                    </h3>

                    <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
                        {/* Pie Chart */}
                        <div className="h-[250px] sm:h-[300px] lg:h-[350px]" role="img" aria-label="Pie chart showing feet drilled by category">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        paddingAngle={4}
                                        dataKey="value"
                                        animationDuration={reducedMotion ? 0 : 1500}
                                        animationEasing="ease-out"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.color}
                                                stroke="white"
                                                strokeWidth={2}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend content={<CustomLegend />} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Category Breakdown */}
                        <div className="space-y-4">
                            {categoryData.map((category, index) => (
                                <motion.div
                                    key={category.name}
                                    initial={{ opacity: 0, x: reducedMotion ? 0 : 20 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{
                                        duration: reducedMotion ? 0.1 : 0.4,
                                        delay: reducedMotion ? 0 : 0.6 + index * 0.1
                                    }}
                                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                                >
                                    <div
                                        className="w-4 h-4 rounded-full flex-shrink-0"
                                        style={{ backgroundColor: category.color }}
                                        aria-hidden="true"
                                    />
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900">{category.name}</p>
                                        <p className="text-sm text-gray-500">
                                            {((category.value / 29700) * 100).toFixed(1)}% of total
                                        </p>
                                    </div>
                                    <p className="font-mono font-semibold text-gray-900">
                                        {category.value.toLocaleString('en-IN')} ft
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Sample data disclaimer */}
                    <p className="text-center text-sm text-gray-400 mt-6">
                        Sample data for demonstration purposes
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
