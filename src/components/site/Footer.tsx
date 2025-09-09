import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Phone, MessageCircle, Mail, Youtube, Instagram, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const quickLinks = [
    { href: "/egitimler", label: "Eğitimler" },
    { href: "/egitmenler", label: "Eğitmenler" },
    { href: "/imkanlar", label: "İmkanlar" },
    { href: "/video", label: "Video" },
    { href: "/iletisim", label: "İletişim" },
    { href: "/hakkimizda", label: "Hakkımızda" },
  ];

  const socialLinks = [
    { icon: Youtube, href: siteConfig.youtubeChannelUrl, label: "YouTube" },
    { icon: Instagram, href: "https://instagram.com/vatoz_dalis_merkezi", label: "Instagram" },
  ];

  return (
    <footer className="mt-20 bg-neutral-bgMuted border-t border-neutral-border">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Motto */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold text-brand-primary font-heading mb-3">
              Vatoz Dalış Merkezi
            </div>
            <p className="text-gray-600 mb-6 max-w-md">
              PADI & CMAS sertifikalı eğitmenlerle güvenli dalış eğitimi. 
              Küçük gruplar, kişiselleştirilmiş yaklaşım.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-brand-secondary" />
                <span className="text-gray-600">{siteConfig.city}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-brand-secondary" />
                <a 
                  href={`tel:+${siteConfig.phoneE164}`}
                  className="text-gray-600 hover:text-brand-primary transition-colors"
                >
                  +{siteConfig.phoneE164}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-brand-secondary" />
                <a 
                  href={`mailto:${siteConfig.email}`}
                  className="text-gray-600 hover:text-brand-primary transition-colors"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-neutral-text mb-4">Hızlı Erişim</h3>
            <nav className="space-y-2">
              {quickLinks.map(link => (
                <div key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-gray-600 hover:text-brand-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
            </nav>
          </div>

          {/* Contact Actions */}
          <div>
            <h3 className="font-semibold text-neutral-text mb-4">İletişim</h3>
            <div className="space-y-3">
              <Button 
                asChild 
                variant="outline" 
                size="sm" 
                className="w-full justify-start"
              >
                <a href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent(siteConfig.defaultWhatsappText)}`}>
                  <MessageCircle className="mr-2 h-4 w-4 text-green-500" />
                  WhatsApp'tan Yaz
                </a>
              </Button>
              
              <div className="flex gap-2">
                {socialLinks.map(social => {
                  const Icon = social.icon;
                  return (
                    <Button key={social.label} asChild variant="ghost" size="icon">
                      <a href={social.href} target="_blank" rel="noopener noreferrer">
                        <Icon className="h-4 w-4" />
                        <span className="sr-only">{social.label}</span>
                      </a>
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        
        <Separator className="my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>
            © {new Date().getFullYear()} {siteConfig.name}. Tüm hakları saklıdır.
          </div>
          <div className="flex gap-4">
            <Link href="/gizlilik" className="hover:text-brand-primary transition-colors">
              Gizlilik Politikası
            </Link>
            <Link href="/kullanim-kosullari" className="hover:text-brand-primary transition-colors">
              Kullanım Koşulları
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
