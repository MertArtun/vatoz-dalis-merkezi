import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: string;
  originalPrice?: string;
  popular?: boolean;
  features: string[];
  includes: string[];
  duration: string;
  level: string;
  cta: {
    text: string;
    href: string;
  };
}

const pricingPlans: PricingPlan[] = [
  {
    id: "basic",
    name: "Bir Yıldız Dalıcı",
    description: "Dalış dünyasına ilk adım",
    price: "₺2.500",
    duration: "3-4 gün",
    level: "Başlangıç",
    features: [
      "Teorik eğitim (8 saat)",
      "Havuz eğitimi (4 saat)",
      "2 açık su dalışı",
      "CMAS sertifikası",
      "Eğitim materyalleri"
    ],
    includes: [
      "Tüm ekipman dahil",
      "Küçük grup (max 4 kişi)",
      "Deneyimli eğitmen",
      "Sertifika ücreti"
    ],
    cta: {
      text: "Başla",
      href: "/egitimler"
    }
  },
  {
    id: "intermediate",
    name: "İki Yıldız Dalıcı",
    description: "İleri teknikler ve derin dalış",
    price: "₺3.200",
    originalPrice: "₺3.500",
    popular: true,
    duration: "4-5 gün",
    level: "Orta",
    features: [
      "İleri teorik eğitim",
      "Derin su dalışı (30m)",
      "Navigasyon eğitimi",
      "Gece dalışı",
      "5 farklı dalış türü",
      "CMAS İki Yıldız sertifikası"
    ],
    includes: [
      "Premium ekipman",
      "Özel eğitmen",
      "Tüm dalış ücretleri",
      "Dijital sertifika",
      "1 yıl ücretsiz tekrar"
    ],
    cta: {
      text: "En Popüler",
      href: "/egitimler"
    }
  },
  {
    id: "advanced",
    name: "Üç Yıldız Dalıcı",
    description: "Profesyonel seviye ve liderlik",
    price: "₺4.800",
    duration: "5-6 gün",
    level: "İleri",
    features: [
      "Profesyonel eğitim",
      "Kurtarma teknikleri",
      "Dalış liderliği",
      "Acil durum müdahalesi",
      "Grup yönetimi",
      "İlk yardım sertifikası",
      "CMAS Üç Yıldız sertifikası"
    ],
    includes: [
      "Profesyonel ekipman",
      "Uzman eğitmen",
      "Tüm materyaller",
      "Uluslararası sertifika",
      "2 yıl ücretsiz tekrar",
      "Eğitmen yardımcısı fırsatı"
    ],
    cta: {
      text: "İleri Seviye",
      href: "/egitimler"
    }
  }
];

export function PricingComparison() {
  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            Eğitim Paketleri
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Seviyenize uygun paketi seçin ve dalış yolculuğunuza başlayın
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
          {pricingPlans.map((plan) => (
            <Card 
              key={plan.id} 
              className={`relative overflow-hidden card-enhanced ${
                plan.popular 
                  ? 'ring-2 ring-brand-accent-400 scale-105 shadow-2xl' 
                  : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-brand-accent-500 to-brand-accent-600 text-white text-center py-2 text-sm font-medium">
                  <Star className="inline w-4 h-4 mr-1" />
                  En Popüler Seçim
                </div>
              )}

              <CardHeader className={plan.popular ? "pt-12" : ""}>
                {/* Level Badge */}
                <div className="flex items-center justify-between mb-2">
                  <Badge 
                    variant="secondary" 
                    className={
                      plan.level === "Başlangıç" ? "bg-green-100 text-green-800" :
                      plan.level === "Orta" ? "bg-blue-100 text-blue-800" :
                      "bg-purple-100 text-purple-800"
                    }
                  >
                    {plan.level}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{plan.duration}</span>
                </div>

                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-base">
                  {plan.description}
                </CardDescription>

                {/* Pricing */}
                <div className="flex items-baseline gap-2 mt-4">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  {plan.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      {plan.originalPrice}
                    </span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Features */}
                <div>
                  <h4 className="font-medium mb-3">Eğitim İçeriği:</h4>
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-brand-secondary-600 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Includes */}
                <div>
                  <h4 className="font-medium mb-3">Pakete Dahil:</h4>
                  <ul className="space-y-2">
                    {plan.includes.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-brand-accent-600 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>

              <CardFooter className="flex flex-col gap-3">
                {/* Primary CTA */}
                <Button 
                  asChild 
                  className={`w-full btn-enhanced ${
                    plan.popular 
                      ? 'bg-brand-accent-500 hover:bg-brand-accent-600 text-white' 
                      : ''
                  }`}
                  variant={plan.popular ? "accent" : "default"}
                >
                  <a href={plan.cta.href}>
                    {plan.cta.text}
                  </a>
                </Button>

                {/* Contact Options */}
                <div className="grid grid-cols-2 gap-2 w-full">
                  <Button 
                    asChild 
                    variant="outline" 
                    size="sm"
                    className="btn-enhanced"
                  >
                    <a href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent(`Merhaba, ${plan.name} paketi hakkında bilgi almak istiyorum.`)}`}>
                      <MessageCircle className="mr-1 h-3 w-3" />
                      WhatsApp
                    </a>
                  </Button>
                  
                  <Button 
                    asChild 
                    variant="outline" 
                    size="sm"
                    className="btn-enhanced"
                  >
                    <a href={`tel:+${siteConfig.phoneE164}`}>
                      <Phone className="mr-1 h-3 w-3" />
                      Ara
                    </a>
                  </Button>
                </div>

                {/* Additional Info */}
                <p className="text-xs text-muted-foreground text-center">
                  Taksit imkanları için iletişime geçin
                </p>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Hangi paketi seçeceğinizden emin değil misiniz?
          </p>
          <Button 
            asChild 
            variant="outline" 
            size="lg"
            className="btn-enhanced"
          >
            <a href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent("Merhaba, hangi dalış eğitimi paketinin bana uygun olduğu konusunda danışmanlık almak istiyorum.")}`}>
              <MessageCircle className="mr-2 h-4 w-4" />
              Ücretsiz Danışmanlık Al
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
