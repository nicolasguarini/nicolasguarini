import ContactForm from "@/src/components/contactForm"
import { Metadata } from "next"
import PageHeader from "@/src/components/layout/pageHeader"

export const metadata: Metadata = {
	alternates: { canonical: "/contact" },
	title: "Contact",
    description: "If you have an interesting idea, a job offer, a project that you would like to start, if you want to ask me anything, or if you just want to say hello, contact me!",

    openGraph: {
        title: "Contact",
        description: "If you have an interesting idea, a job offer, a project that you would like to start, if you want to ask me anything, or if you just want to say hello, contact me!",
    }
}

export default function Page() {
    return (
        <>
            <PageHeader
                path="/contact"
                title="Contact"
                breadcrumbs={[{ label: "Contact" }]}
                intro="If you have an interesting idea, a job offer, a project that you would like to start, if you want to ask me anything, or if you just want to say hello, contact me!"
            />
            <div className="wrap grid gap-x-12 gap-y-12 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-24">
                <div>
                    <h2 className="text-item">Prefer email?</h2>
                    <a href="mailto:web@nicolasguarini.it" className="mt-3 inline-block py-1 text-lg underline hover:no-underline">
                        web@nicolasguarini.it
                    </a>
                </div>
                <ContactForm />
            </div>
        </>
    );
}
