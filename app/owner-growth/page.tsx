import type { Metadata } from "next";
import Link from "next/link";

const title = "Owner Growth Partnership for Vacation Rental Managers | Braggly";
const description =
  "A monthly digital growth partnership that helps vacation rental managers attract qualified property owners and turn more inquiries into consultations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/owner-growth" },
  openGraph: { title, description, url: "/owner-growth", type: "website" },
  twitter: { card: "summary", title, description },
};

const stages = [
  ["Get found in the right markets", "Improve owner-facing city pages, search visibility, and content that answers the questions owners ask before hiring a manager."],
  ["Qualify before the call", "Give owners one clear inquiry path. Check the market, property type, and your requirements before inviting a prospect to book."],
  ["Turn interest into consultations", "Set expectations about how you manage rentals and give good-fit owners a clear next step."],
  ["Follow up on open opportunities", "Reconnect with qualified owners who haven’t booked or missed a call, so strong inquiries don’t go quiet unnoticed."],
];

function ConsultationLink() {
  return (
    <Link
      href="/contact"
      className="inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 py-3 text-center font-semibold text-primary-dark hover:bg-blue-50 focus-visible:outline-offset-4"
    >
      Request a growth consultation
    </Link>
  );
}

export default function OwnerGrowthPage() {
  return (
    <>
      <section aria-labelledby="owner-growth-heading" className="bg-primary-dark py-16 text-white sm:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-100">
              Braggly’s Owner Growth Partnership
            </p>
            <h1 id="owner-growth-heading" className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Get more consultations with owners whose rentals you can actually manage.
            </h1>
            <p className="mb-8 mt-6 max-w-2xl text-lg text-blue-50 sm:text-xl">
              Braggly is a monthly digital growth partner for vacation rental management companies.
              We help property owners find you, qualify inquiries for the markets you serve,
              and follow up so good opportunities don’t go quiet.
            </p>
            <ConsultationLink />
          </div>
        </div>
      </section>

      <section aria-labelledby="monthly-partnership" className="container-custom py-16 sm:py-20">
        <div className="mb-10 max-w-3xl">
          <h2 id="monthly-partnership" className="mb-4 text-3xl font-bold sm:text-4xl">
            What your monthly retainer covers
          </h2>
          <p className="text-lg text-text-secondary">
            A full inbox doesn’t mean more properties under management. If owners are outside your service
            area or aren’t a fit for how you operate, you lose time before the real conversation starts.
            We improve the path from discovery to consultation using what already works.
          </p>
        </div>
        <ol className="grid gap-5 sm:grid-cols-2">
          {stages.map(([heading, detail], index) => (
            <li key={heading} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p aria-hidden="true" className="mb-2 font-semibold text-primary">0{index + 1}</p>
              <h3 className="mb-2 text-xl font-bold">{heading}</h3>
              <p className="text-text-secondary">{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="results" className="bg-bg-light py-14 sm:py-20">
        <div className="container-custom grid gap-8 lg:grid-cols-2">
          <div>
            <h2 id="results" className="mb-4 text-3xl font-bold">Know which inquiries become real conversations.</h2>
            <p className="text-text-secondary">
              We agree on what makes an owner a fit, establish a baseline, and report how many qualified
              consultations actually took place. We track signed properties separately, so you can see
              where prospects dropped off without confusing inquiries with agreements.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="mb-3 text-xl font-bold">What this can look like</h3>
            <p className="text-text-secondary">
              An owner finds a page for their city, requests a rental estimate through one shared form,
              and answers a few fit questions before booking. If the owner is a fit but doesn’t take
              the next step, there’s a clear follow-up. You don’t need a new website if the one you have can do the job.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="talk" className="bg-slate-900 py-14 text-white sm:py-20">
        <div className="container-custom text-center">
          <h2 id="talk" className="mb-4 text-3xl font-bold">Let’s look at how owners find and hire you.</h2>
          <p className="mx-auto mb-7 max-w-xl text-slate-200">
            Tell us which markets you want to grow in and where owner inquiries tend to stall.
            We’ll talk through whether the monthly partnership is a fit.
          </p>
          <ConsultationLink />
        </div>
      </section>
    </>
  );
}
