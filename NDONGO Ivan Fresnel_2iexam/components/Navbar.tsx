'use client'

import Link from 'next/link'

export default function Navbar() {
  return (
    <div className="navbar bg-base-100 shadow-lg">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/create">Créer un article</Link></li>
            <li><Link href="/apropos">À propos</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/mentions-legales">Mentions légales</Link></li>
          </ul>
        </div>
        
        {/* Logo avec image cliquable et texte non cliquable */}
        <div className="flex items-center gap-2">
          <Link href="/" className="btn btn-ghost btn-circle">
            <div className="avatar">
              <div className="w-10 h-10 rounded-lg overflow-hidden">
                <img 
                  src="https://img.freepik.com/vecteurs-premium/symbole-geometrique-bleu-blanc-dessin-bleu-bas_1223804-2.jpg?semt=ais_related_payload_trends&w=740&q=80"
                  alt="Blog UI Logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Link>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Blog UI
          </span>
        </div>
      </div>
      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link href="/">Accueil</Link></li>
          <li><Link href="/create">Créer un article</Link></li>
          <li tabIndex={0} className="dropdown dropdown-hover">
            <details>
              <summary>Pages</summary>
              <ul className="p-2 shadow menu dropdown-content z-[1] bg-base-100 rounded-box w-52">
                <li><Link href="/apropos">À propos</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/mentions-legales">Mentions légales</Link></li>
              </ul>
            </details>
          </li>
        </ul>
      </div>

      <div className="navbar-end gap-2">
        {/* Boutons Connexion et Inscription avec liens corrigés */}
        <Link href="/Connexion">
          <button className="btn btn-ghost btn-sm">
            Connexion
          </button>
        </Link>
        
        <Link href="/Inscription">
          <button className="btn btn-primary btn-sm">
            Inscription
          </button>
        </Link>
        
        {/* Menu utilisateur */}
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full bg-primary flex items-center justify-center text-white">
              <span className="text-lg">👤</span>
            </div>
          </label>
          <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
            <li><a>Profil</a></li>
            <li><a>Paramètres</a></li>
            <li><a>Déconnexion</a></li>
          </ul>
        </div>
      </div>
    </div>
  )
}