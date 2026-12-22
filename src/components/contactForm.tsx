'use client';

import { useForm, ValidationError } from '@formspree/react';
import { PRIVACY_POLICY_URL } from '@/src/lib/links';

const field = 'w-full border-2 border-ink bg-cube-u px-4 py-3 text-lg placeholder:text-muted';

export default function ContactForm() {
	const [state, handleSubmit] = useForm('mzbljvpn');

	if (state.succeeded) {
		return <p role="status" className="text-item font-semibold">Thanks, your message is on its way.</p>;
	}

	return (
		<form className="flex max-w-2xl flex-col gap-6" onSubmit={handleSubmit}>
			<div className="flex flex-col gap-2">
				<label htmlFor="name" className="font-semibold">Name</label>
				<input id="name" className={field} type="text" name="name" autoComplete="name" required />
			</div>
			<div className="flex flex-col gap-2">
				<label htmlFor="email" className="font-semibold">Email</label>
				<input id="email" className={field} type="email" name="email" autoComplete="email" required />
			</div>
			<div className="flex flex-col gap-2">
				<label htmlFor="message" className="font-semibold">Message</label>
				<textarea id="message" className={field} name="message" rows={7} required />
			</div>

			<div role="alert">
				<ValidationError className="font-medium text-cube-r" errors={state.errors} />
			</div>

			<div className="flex flex-wrap items-center gap-x-6 gap-y-4">
				<button type="submit" disabled={state.submitting} className="btn bg-cube-b border-cube-b px-8 text-white hover:border-ink hover:bg-ink">
					{state.submitting ? 'Sending' : 'Send message'}
				</button>
				<p className="max-w-[36ch] text-sm text-muted">
					By sending this form, you agree to my{' '}
					<a href={PRIVACY_POLICY_URL} className="underline">Privacy Policy</a>.
				</p>
			</div>
		</form>
	);
}
