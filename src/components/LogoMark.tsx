import Link from "next/link";

export default function LogoMark() {
  return (
    <Link href="/" className="fixed top-8 left-8 z-40 group block">
      <img
        src="/images/ficta-logo-v2.png"
        alt="Ficta"
        className="h-20 w-auto transition-transform duration-300 group-hover:scale-105"
      />
    </Link>
  );
}
