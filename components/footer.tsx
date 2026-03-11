"use client"

import { Github, Linkedin, Mail, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/HARSH182003560",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/harsh-gupta007/",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:guptaharsh18420012gmail.com",
      label: "Email",
    },
  ]

  return (
    <footer className="py-8 border-t border-border bg-card/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>&copy; {currentYear} Harsh Gupta</span>
            <span className="hidden sm:inline">—</span>
            <span className="hidden sm:flex items-center gap-1">
              Built with <Heart className="h-4 w-4 text-destructive fill-destructive" /> using React & Tailwind
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                aria-label={link.label}
              >
                <link.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Mobile Built With */}
        <p className="sm:hidden text-center text-sm text-muted-foreground mt-4 flex items-center justify-center gap-1">
          Built with <Heart className="h-4 w-4 text-destructive fill-destructive" /> using React & Tailwind
        </p>
      </div>
    </footer>
  )
}
