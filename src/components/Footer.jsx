import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Supabase Blog Sample</p>
      <small>Deploy on Netlify · Data by Supabase</small>
    </footer>
  )
}

