'use client';

import { useForm, ValidationError } from '@formspree/react';

export default function NewsletterContactForm() {
	const [state, handleSubmit] = useForm('mblrydkp');

	if (state.succeeded) {
		return <p role="status" className="py-3 text-lg font-medium">Thanks for joining.</p>;
	}

	return (
		<form onSubmit={handleSubmit}>
			<div className="flex flex-col gap-2 sm:flex-row">
				<label htmlFor="newsletter-email" className="sr-only">Email address</label>
				<input
					id="newsletter-email"
					type="email"
					name="email"
					autoComplete="email"
					required
					placeholder="Your email address"
					className="min-h-12 w-full bg-cube-u px-4 text-ink placeholder:text-muted"
				/>
				<button
					type="submit"
					disabled={state.submitting}
					className="btn border-cube-d bg-cube-d text-ink hover:border-white hover:bg-white"
				>
					{state.submitting ? 'Sending' : 'Subscribe'}
				</button>
			</div>
			<div role="alert">
				<ValidationError className="mt-2 text-cube-d" errors={state.errors} />
			</div>
		</form>
	);
}
