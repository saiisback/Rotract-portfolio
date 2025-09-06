export default function Footer() {
  return (
    <footer className="bg-background border-t border-primary/35 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-xl font-bold text-foreground mb-4">About Rotaract</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Rotaract is a global network of young leaders dedicated to creating positive change in communities
              worldwide through service, leadership development, and international understanding.
            </p>
            <div className="flex space-x-4">
              {[
                { name: "Facebook", icon: "📘" },
                { name: "Instagram", icon: "📷" },
                { name: "LinkedIn", icon: "💼" },
                { name: "Twitter", icon: "🐦" },
              ].map((social) => (
                <button
                  key={social.name}
                  className="w-10 h-10 bg-primary/20 sharp flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
                >
                  <span className="text-primary group-hover:text-primary-foreground text-sm">{social.icon}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: "About Us", href: "#about" },
                { name: "Our Events", href: "#events" },
                { name: "Projects", href: "#projects" },
                { name: "Join Us", href: "#join" },
                { name: "Gallery", href: "#gallery" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold text-foreground mb-4">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <p className="text-muted-foreground">
                <strong className="text-foreground">Email:</strong>
                <br />
                contact@rotaractexcellence.org
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Phone:</strong>
                <br />
                +1 (555) 123-4567
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Address:</strong>
                <br />
                123 Excellence Street
                <br />
                Leadership City, LC 12345
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/35 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="font-serif text-2xl font-bold text-foreground mb-4 md:mb-0">
              Rotaract Club of Excellence
            </div>
            <div className="text-muted-foreground text-sm text-center md:text-right">
              <p>&copy; 2024 Rotaract Club of Excellence. All rights reserved.</p>
              <p className="mt-1">
                <a href="#" className="hover:text-primary transition-colors duration-200">
                  Privacy Policy
                </a>
                {" • "}
                <a href="#" className="hover:text-primary transition-colors duration-200">
                  Terms of Service
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
