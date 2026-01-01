// Screenshot data - Replace these with your actual app screenshots
// Place your screenshot images in public/screenshots/ folder

export const screenshots = [
    {
        id: 1,
        src: '/screenshots/home.png',
        alt: 'RigLedger Home Screen',
        title: 'Home Dashboard',
        description: 'Overview of your drilling operations at a glance',
    },
    {
        id: 2,
        src: '/screenshots/ledger.png',
        alt: 'Ledger Management Screen',
        title: 'Ledger Management',
        description: 'Track and manage daily drilling entries',
    },
    {
        id: 3,
        src: '/screenshots/vehicles.png',
        alt: 'Vehicle Selection Screen',
        title: 'Multi-Vehicle Support',
        description: 'Manage multiple drilling vehicles easily',
    },
    {
        id: 4,
        src: '/screenshots/stats.png',
        alt: 'Statistics Dashboard',
        title: 'Statistics',
        description: 'Visualize your drilling data with charts',
    },
    {
        id: 5,
        src: '/screenshots/side-ledger-stats.png',
        alt: 'Side Ledger Statistics Dashboard',
        title: 'Side Ledger Statistics',
        description: 'Visualize your diesel/pvc/bit/hammer data with charts',
    },
    {
        id: 6,
        src: '/screenshots/side-ledger.png',
        alt: 'Side Ledger Screen',
        title: 'Side Ledger',
        description: 'Track additional expenses and operations',
    },
    {
        id: 7,
        src: '/screenshots/export.png',
        alt: 'Export Options Screen',
        title: 'Export Options',
        description: 'Export to CSV or PDF formats',
    },
    {
        id: 8,
        src: '/screenshots/backup.png',
        alt: 'Backup Screen',
        title: 'Data Backup',
        description: 'Secure backup and restore functionality',
    },
    {
        id: 9,
        src: '/screenshots/vehicle-settings.png',
        alt: 'Vehicle Settings Screen',
        title: 'Vehicle Settings',
        description: 'Customize Vehicle preferences',
    },
    {
        id: 10,
        src: '/screenshots/filter.png',
        alt: 'Filter Details Screen',
        title: 'Filter Details',
        description: 'View complete Filtered information',
    },
]

// Placeholder function to generate demo screenshots
// Remove this in production and use actual images
export function getPlaceholderScreenshot(index) {
    const colors = [
        ['#252B49', '#315D9A'],
        ['#315D9A', '#618DCE'],
        ['#618DCE', '#252B49'],
        ['#252B49', '#618DCE'],
        ['#315D9A', '#252B49'],
    ]

    const [color1, color2] = colors[index % colors.length]
    return `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="360" height="780" viewBox="0 0 360 780">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color1}"/>
          <stop offset="100%" style="stop-color:${color2}"/>
        </linearGradient>
      </defs>
      <rect width="360" height="780" fill="url(#grad)"/>
      <text x="180" y="390" font-family="system-ui" font-size="24" fill="white" text-anchor="middle" opacity="0.8">
        Screenshot ${index + 1}
      </text>
    </svg>
  `)}`
}
