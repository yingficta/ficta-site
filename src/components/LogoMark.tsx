import Link from "next/link";

export default function LogoMark() {
  return (
    <Link href="/" className="fixed top-8 left-8 z-40 group block">
      <img
        src="/images/ficta-logo.png"
        alt="Ficta"
        className="h-12 w-auto rounded-md shadow-sm transition-transform duration-300 group-hover:scale-105"
      />
    </Link>
  );
}
