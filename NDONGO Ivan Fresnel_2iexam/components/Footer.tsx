import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded mt-auto">
      <nav className="grid grid-flow-col gap-4">
        <Link href="/apropos" className="link link-hover">À propos</Link>
        <Link href="/contact" className="link link-hover">Contact</Link>
        <Link href="/legal" className="link link-hover">Mentions légales</Link>
      </nav>
      <nav>
        <div className="grid grid-flow-col gap-4">
          {/* Icônes sociales */}
        </div>
      </nav>
      <aside>
        <p>Copyright © 2026 - Ivan Fresnel- Tous droits réservés</p>
      </aside>
    </footer>
  )
}