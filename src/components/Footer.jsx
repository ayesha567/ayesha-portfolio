import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          Made with <Heart size={13} fill="#ef4444" color="#ef4444" /> by Ayesha.Design
        </span>
        <span>© {new Date().getFullYear()} Ayesha.Design, All rights reserved.</span>
      </div>
    </footer>
  )
}
