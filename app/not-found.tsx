import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm font-semibold text-teal">404</p>
      <h1 className="mt-2 text-4xl">This page is not available</h1>
      <p className="mt-3 text-muted">The address may have changed. You can return home or browse treatments.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="rounded-full bg-teal px-5 py-3 font-semibold text-white">Home</Link>
        <Link href="/services" className="rounded-full border border-line px-5 py-3 font-semibold">Services</Link>
      </div>
    </section>
  );
}
