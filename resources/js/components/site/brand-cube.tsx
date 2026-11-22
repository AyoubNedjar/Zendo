/** Brand cube, rebuilt from the logo: cream top, orange faces, navy edges. */
export default function BrandCube({ className = '' }: { className?: string }) {
    return (
        <svg viewBox="0 0 100 108" className={className} aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 56 L90 33 V75 L50 98 Z" fill="#F47D08" fillOpacity={0.82} />
            <path d="M10 33 L50 56 V98 L10 75 Z" fill="#F47D08" />
            <path d="M50 10 L90 33 L50 56 L10 33 Z" fill="#F8F7F4" />
            <path
                d="M50 10 L90 33 L50 56 L10 33 Z M50 56 L90 33 V75 L50 98 Z M50 56 L10 33 V75 L50 98 Z"
                stroke="#0D1B32"
                strokeWidth={3.2}
                strokeLinejoin="round"
                strokeLinecap="round"
            />
        </svg>
    );
}
