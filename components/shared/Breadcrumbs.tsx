import Link from "next/link";

export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: { name: string; href: string }[];
  tone?: "light" | "dark";
}) {
  const color = tone === "dark" ? "text-muted" : "text-white/90";
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-2 text-sm ${color}`}>
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:underline">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
