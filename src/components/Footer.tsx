"use client"
import { Link } from "react-router-dom"
import { Store, Sparkles, Mail, Phone, Facebook, Twitter, Instagram, Youtube, Heart } from "lucide-react"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: "About", href: "/about" },
    { label: "Help", href: "/help" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
  ]

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/foodsphere", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com/foodsphere", label: "Twitter" },
    { icon: Instagram, href: "https://instagram.com/foodsphere", label: "Instagram" },
    { icon: Youtube, href: "https://youtube.com/foodsphere", label: "YouTube" },
  ]

  return (
    <footer className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <Link to="/" className="flex items-center gap-3 justify-center md:justify-start group mb-4">
              <div className="relative">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Store className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Sparkles className="h-1.5 w-1.5 text-orange-600" />
                </div>
              </div>
              <span className="text-2xl font-bold">FoodSphere</span>
            </Link>
            <p className="text-white/90 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Revolutionizing food delivery with live kitchen updates and real-time tracking.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.href}
                  className="text-white/80 hover:text-white transition-colors duration-300 text-sm hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 justify-center md:justify-end text-sm">
                <Mail className="w-4 h-4" />
                <span>huzaifa@foodsphere.com</span>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-end text-sm">
                <Phone className="w-4 h-4" />
                <span>+92 317 7642433</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-3 justify-center md:justify-end">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <span>© {currentYear} FoodSphere. Made with</span>
              <Heart className="w-4 h-4 text-red-300 fill-current" />
              <span>Zaif in Pakistan</span>
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <Link to="/privacy" className="hover:underline">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:underline">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
