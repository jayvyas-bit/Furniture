import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-5 pb-24 pt-24 md:px-[1.25rem] md:pt-[8rem]">
      <p className="label text-muted">(404)</p>
      <h1 className="display mt-6 max-w-[14ch] text-[clamp(44px,6.6vw,8rem)] leading-[0.98]">
        This page has <span className="serif">moved</span> on.
      </h1>
      <p className="mt-8 max-w-md text-[17px] text-muted">
        The page you are looking for is not here. Browse the collection or get in touch and we will help.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/collections"
          className="focus-ring inline-flex min-h-11 items-center rounded-full bg-ink px-7 text-[15px] text-paper transition hover:opacity-85"
        >
          Explore the collection
        </Link>
        <Link
          href="/contact"
          className="focus-ring inline-flex min-h-11 items-center rounded-full border border-ink/25 px-7 text-[15px] transition hover:border-ink"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}
