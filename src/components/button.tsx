import Link from 'next/link';

export default function Button({
	href,
	variant = 'primary',
	children,
}: {
	href: string;
	variant?: 'primary' | 'outline';
	children: React.ReactNode;
}) {
	return (
		<Link
			href={href}
			className={`btn ${variant === 'primary' ? 'bg-ink text-white hover:bg-transparent hover:text-ink' : 'hover:bg-ink hover:text-white'}`}
		>
			{children}
		</Link>
	);
}
