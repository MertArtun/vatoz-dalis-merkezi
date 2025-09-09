"use client";
import { siteConfig } from "@/config/site";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTAWhatsAppBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-neutral-border shadow-lg z-50">
      <div className="container h-16 grid grid-cols-3 gap-1 p-2">
        <Button 
          asChild 
          variant="ghost" 
          size="sm" 
          className="flex-col h-full gap-1 text-xs"
        >
          <a href={`tel:+${siteConfig.phoneE164}`}>
            <Phone className="h-4 w-4" />
            Ara
          </a>
        </Button>
        
        <Button 
          asChild 
          variant="secondary" 
          size="sm" 
          className="flex-col h-full gap-1 text-xs bg-green-500 hover:bg-green-600 text-white"
        >
          <a href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent(siteConfig.defaultWhatsappText)}`}>
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </Button>
        
        <Button 
          asChild 
          variant="ghost" 
          size="sm" 
          className="flex-col h-full gap-1 text-xs"
        >
          <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Bilgi Talebi – " + siteConfig.name)}`}>
            <Mail className="h-4 w-4" />
            E-posta
          </a>
        </Button>
      </div>
    </div>
  );
}
