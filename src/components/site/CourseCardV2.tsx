import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Users, Award, MessageCircle, UserPlus } from "lucide-react";
import { siteConfig } from "@/config/site";

interface CourseCardV2Props {
  title: string;
  level: string;
  agency: string;
  duration: string;
  description: string;
  usps: string[];
  priceHint?: string;
  featured?: boolean;
  href: string;
}

export function CourseCardV2({
  title,
  level,
  agency,
  duration,
  description,
  usps,
  priceHint,
  featured = false,
  href
}: CourseCardV2Props) {
  const whatsappMessage = `Merhaba, ${title} eğitimi hakkında bilgi almak istiyorum.`;

  return (
    <Card className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${featured ? 'ring-2 ring-brand-accent-400 scale-105' : ''}`}>
      {/* Featured/Price Hint Badge */}
      {(priceHint || featured) && (
        <div className="absolute top-4 right-4 z-10">
          <Badge 
            variant={featured ? "accent" : "secondary"}
            className="shadow-lg"
          >
            {priceHint || "Öne Çıkan"}
          </Badge>
        </div>
      )}

      {/* Agency Badge - Top Left */}
      <div className="absolute top-4 left-4 z-10">
        <Badge variant="outline" className="bg-white/90 backdrop-blur-sm">
          {agency}
        </Badge>
      </div>

      <CardHeader className="pt-16">
        {/* Level Chip */}
        <div className="flex items-center gap-2 mb-2">
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            level === "Başlangıç" ? "bg-green-100 text-green-800" :
            level === "Orta" ? "bg-blue-100 text-blue-800" :
            level === "İleri" ? "bg-purple-100 text-purple-800" :
            "bg-orange-100 text-orange-800"
          }`}>
            {level}
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-3 w-3" />
            {duration}
          </div>
        </div>

        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        <CardDescription className="text-base leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {/* 3 USP Bullets */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
            <Users className="h-3 w-3" />
            <span>Küçük grup eğitimi</span>
          </div>
          
          {usps.slice(0, 3).map((usp, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-2 h-2 bg-brand-secondary-400 rounded-full mt-2 flex-shrink-0" />
              <span className="text-sm leading-relaxed">{usp}</span>
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 pt-0">
        {/* Dual CTA */}
        <div className="grid grid-cols-2 gap-3 w-full">
          <Button asChild variant="default" className="btn-enhanced">
            <Link href={href}>
              <UserPlus className="mr-2 h-4 w-4" />
              Kayıt Ol
            </Link>
          </Button>
          
          <Button asChild variant="secondary" className="btn-enhanced">
            <a href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent(whatsappMessage)}`}>
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </div>

        {/* Course Highlights */}
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Award className="h-3 w-3" />
          <span>CMAS Sertifikalı</span>
          <span>•</span>
          <span>Garanti</span>
        </div>
      </CardFooter>
    </Card>
  );
}
