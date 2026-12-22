import Link from 'next/link';

export default function ResumePreview({ title, pdf }) {
  return (
    <section className="mx-auto max-w-5xl py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/" className="text-sm underline">← Back to Portfolio</Link>
          <h1 className="mt-3 text-2xl font-bold md:text-3xl">{title}</h1>
        </div>
        <a href={pdf} download className="rounded-full bg-[#79614D] px-6 py-3 text-sm font-semibold text-white">Download PDF</a>
      </div>
      <iframe src={pdf} title={title} className="w-full rounded-lg border border-[#B59E7D] bg-white" style={{ height: '80vh', minHeight: '480px' }} />
      <p className="mt-3 text-sm">If the preview does not display on your device, use Download PDF above.</p>
    </section>
  );
}
