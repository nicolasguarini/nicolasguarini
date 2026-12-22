'use client';

import { usePathname } from 'next/navigation';
import { notation, scrambleFor } from '@/src/lib/cube';
import Face from './face';

/** Lo scramble da cui nasce la faccia della pagina corrente: si puo' rifare su un cubo vero. */
export default function PageScramble() {
	const pathName = usePathname();

	return (
		<div className="flex items-center gap-4">
			<Face path={pathName} className="w-16" />
			<p className="max-w-[44ch] text-sm leading-relaxed text-line">
				Every page here has its own scramble. This one is{' '}
				<span className="font-mono text-white">{notation(scrambleFor(pathName))}</span>
			</p>
		</div>
	);
}
