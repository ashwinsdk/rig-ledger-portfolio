export default function Logo({ className = '' }) {
    return (
        <img
            src="public/logo.svg"
            alt="Logo"
            class="w-10 h-10 transition-transform duration-200 group-hover:scale-110"
        />
    )
}
