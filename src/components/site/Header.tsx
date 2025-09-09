"use client";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";

export default function Header() {
  const links = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/egitimler", label: "Eğitimler" },
    { href: "/egitmenler", label: "Eğitmenler" },
    { href: "/imkanlar", label: "İmkanlar" },
    { href: "/video", label: "Video" },
    { href: "/iletisim", label: "İletişim" },
  ];
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 transition-all duration-300">
      <div className="container h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-brand-primary font-heading">
          Vatoz Dalış Merkezi
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex gap-6">
            {links.map(link => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="text-sm font-medium transition-colors hover:text-brand-secondary-400"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          {/* Primary CTA */}
          <Button asChild variant="accent" size="sm" className="btn-enhanced shadow-lg">
            <a href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent(siteConfig.defaultWhatsappText)}`}>
              Hemen Başla
            </a>
          </Button>
          
          <ThemeToggle />
        </div>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Menüyü aç</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <SheetHeader>
              <SheetTitle className="text-left text-brand-primary">
                Vatoz Dalış Merkezi
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-3 mt-6">
              {links.map(link => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className="flex items-center py-3 text-lg font-medium transition-colors hover:text-brand-secondary-400 border-b border-border/50"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center justify-between py-3 border-b border-border/50">
                <span className="text-lg font-medium">Tema</span>
                <ThemeToggle />
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
