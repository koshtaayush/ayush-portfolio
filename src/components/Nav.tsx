'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { siteData } from '@/lib/content'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsDark(document.documentElement.getAttribute('data-theme') === 'dark')
  }, [])

  const toggleTheme = () => {
    const next = isDark ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
    setIsDark(!isDark)
  }

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <Link href="/" className="nav-name">{siteData.name}</Link>
      <div className="nav-links">
        <Link href="/career" className={pathname === '/career' ? 'nav-active' : ''}>About</Link>
        <a href="https://koshtaayush.medium.com/" target="_blank" rel="noopener noreferrer">Blog</a>
        <a href={siteData.resume} target="_blank" rel="noopener noreferrer">Resume</a>
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {isDark ? '☀' : '☽'}
        </button>
      </div>
    </nav>
  )
}
