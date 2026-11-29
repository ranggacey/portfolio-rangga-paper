export default function TulisanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="logo" href="/">
            RF<span>.</span>
          </a>
          <nav className="slim-nav" aria-label="Navigasi tulisan">
            <a href="/">Beranda</a>
            <a href="/tulisan">Tulisan</a>
          </nav>
        </div>
      </header>
      <div style={{ paddingTop: 64 }}>{children}</div>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            &copy; {new Date().getFullYear()} Rangga Figo Hidayat &middot; Demak,
            Jawa Tengah
          </p>
          <p>
            <a href="https://ranggafigo.blog">ranggafigo.blog</a>
          </p>
        </div>
      </footer>
    </>
  );
}
