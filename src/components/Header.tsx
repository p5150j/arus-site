import Link from 'next/link';

/**
 * Sticky top bar. One line at every width: the nav keeps its room, and the
 * location and email only appear once there's space for them.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-yellow text-ink border-t-2 border-b border-ink">
      <div className="mx-auto max-w-site px-5 md:px-10 py-3 flex items-baseline gap-x-8 whitespace-nowrap label">
        <Link href="/" className="hover:underline underline-offset-4">Patrick Ortell</Link>
        <span className="hidden lg:block">Fort Collins, Colorado · remote, like always</span>
        <a href="mailto:patrick.ortell@arus.io" className="hidden xl:block hover:underline underline-offset-4">patrick.ortell@arus.io</a>
        <nav className="ml-auto flex gap-3 md:gap-4">
          <Link href="/blog" className="hover:underline underline-offset-4">Writing</Link>
          <Link href="/resume" className="hover:underline underline-offset-4">Resume</Link>
          <a href="https://travel.arus.io/" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">Travel</a>
        </nav>
      </div>
    </header>
  );
}
