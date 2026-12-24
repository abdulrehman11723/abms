import Link from "next/link";

export function SectionHeading({ title, text, href, linkLabel }: { title: string; text?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-8 flex sm:mb-10 flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <h2 className="slant text-4xl sm:text-5xl lg:text-6xl">
          <span aria-hidden="true" className="mr-1 text-red">{"//"}</span>
          {title}
        </h2>
        {text && <p className="mt-3 max-w-2xl text-lg opacity-80">{text}</p>}
      </div>
      {href && (
        <Link href={href} className="border-b-2 border-red py-1 font-semibold hover:text-red">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
