import Link from "next/link";

const links = [
  ["Home", "/dashboard/home"],
  ["Services", "/dashboard/service-page"],
  ["About", "/dashboard/about"],
  ["Contact", "/dashboard/contact"],
  ["Assistant", "/dashboard"],
];

export default function Navbar() {
  return (
    <header className="border-b border-plum/10 bg-white">
      <nav className="wrap flex flex-wrap items-center justify-between gap-3 py-4">
        <Link href="/" className="font-display text-2xl">Beauty and Care</Link>
        <ul className="flex flex-wrap gap-5 text-sm font-semibold">
          {links.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="hover:text-rose">{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}