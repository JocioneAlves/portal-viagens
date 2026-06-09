import Link from 'next/link'
import styles from './Layout.module.css'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <>
      <header className={styles.header}>
        <h1>Portal de Viagens</h1>

        <nav>
          <Link href="/">Home</Link>
          <Link href="/destinos">Destinos</Link>
        </nav>
      </header>

      <main className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        © 2026 Portal de Viagens
      </footer>
    </>
  )
}