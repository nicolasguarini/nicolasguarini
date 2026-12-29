import Link from 'next/link';

/** `className` decide i colori: `btn-solid` su fondo chiaro, altrimenti eredita quello del testo. */
export default function Button({ href, className = '', children }: { href: string; className?: string; children: React.ReactNode }) {
	return <Link href={href} className={`btn ${className}`}>{children}</Link>;
}
