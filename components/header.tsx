"use client"

import { Button } from "@/components/ui/button"
import { Car, Menu, X } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Car className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">
            Uber<span className="text-secondary">Quin</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#servicios" className="text-sm font-medium hover:text-primary transition-colors">
            Servicios
          </a>
          <a href="#tarifas" className="text-sm font-medium hover:text-primary transition-colors">
            Tarifas
          </a>
          <a href="#conductores" className="text-sm font-medium hover:text-primary transition-colors">
            Conductores
          </a>
          <a href="#faq" className="text-sm font-medium hover:text-primary transition-colors">
            FAQ
          </a>
          <Link href="/admin/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
            Admin
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="hidden md:inline-flex bg-transparent" asChild>
            <a href="#conductores">Ser Conductor</a>
          </Button>
          <Button size="sm" className="hidden md:inline-flex" asChild>
            <Link href="/request-ride">Solicitar Viaje</Link>
          </Button>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-lg">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
            <a
              href="#servicios"
              className="text-sm font-medium hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Servicios
            </a>
            <a
              href="#tarifas"
              className="text-sm font-medium hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Tarifas
            </a>
            <a
              href="#conductores"
              className="text-sm font-medium hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Conductores
            </a>
            <a
              href="#faq"
              className="text-sm font-medium hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </a>
            <Link
              href="/admin/dashboard"
              className="text-sm font-medium hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Admin
            </Link>
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="outline" size="sm" asChild>
                <a href="#conductores">Ser Conductor</a>
              </Button>
              <Button size="sm" asChild>
                <Link href="/request-ride">Solicitar Viaje</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
