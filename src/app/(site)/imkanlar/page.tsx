import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WaveDivider } from "@/components/ui/wave-divider"
import { siteConfig } from "@/config/site"
import {
  Waves,
  Ship,
  MapPin,
  Clock,
  Users,
  Shield,
  Camera,
  Fish,
  Anchor,
  Compass,
  Target,
  Award,
  CheckCircle,
  Star,
  MessageCircle,
  Calendar,
  Thermometer,
  Eye,
  Lightbulb
} from "lucide-react"

export default function ImkanlarPage() {
  const facilities = [
    {
      title: "Modern Dalış Teknesi",
      description: "15 kişilik kapasiteli, GPS donanımlı, güvenlik ekipmanları tam dalış teknemiz",
      icon: Ship,
      features: ["GPS Navigasyon", "Güvenlik Ekipmanları", "15 Kişilik Kapasite", "VHF Telsiz"],
      badge: "Premium"
    },
    {
      title: "Profesyonel Ekipman Kiralama",
      description: "Mares, Scubapro, Cressi gibi dünya markalarından ekipman kiralama hizmeti",
      icon: Target,
      features: ["Dünya Markası Ekipmanlar", "Düzenli Bakım", "Tüm Bedenlerde", "Hijyenik"],
      badge: "Kaliteli"
    },
    {
      title: "NITROX İstasyonu",
      description: "Kendi NITROX üretim istasyonumuzla zenginleştirilmiş hava karışımları",
      icon: Lightbulb,
      features: ["%32-36 NITROX", "Analiz Sertifikası", "Hızlı Dolum", "Uygun Fiyat"],
      badge: "Teknik"
    },
    {
      title: "Geniş Dalış Noktaları",
      description: "Kocaeli körfezi ve çevresindeki 15+ farklı dalış noktasına erişim",
      icon: MapPin,
      features: ["15+ Dalış Noktası", "Batık Dalışları", "Duvar Dalışları", "Gece Dalışları"],
      badge: "Çeşitli"
    },
    {
      title: "Eğitim Havuzu",
      description: "Başlangıç eğitimleri için özel tasarlanmış, ısıtmalı eğitim havuzu",
      icon: Waves,
      features: ["Isıtmalı Su", "Güvenli Derinlik", "Temiz Ortam", "Eğitim Ekipmanları"],
      badge: "Konforlu"
    },
    {
      title: "Sualtı Fotoğrafçılık",
      description: "Sualtı fotoğraf ve video çekimi için ekipman kiralama ve eğitim hizmeti",
      icon: Camera,
      features: ["Su Geçirmez Kameralar", "Işık Sistemleri", "Eğitim Programı", "Düzenleme Desteği"],
      badge: "Kreatif"
    }
  ]

  const diveSpots = [
    {
      name: "Kandıra Kayalıkları",
      depth: "5-25m",
      visibility: "8-15m",
      difficulty: "Başlangıç",
      features: ["Zengin deniz yaşamı", "Kolay giriş", "Fotoğraf fırsatları"],
      season: "Tüm yıl"
    },
    {
      name: "Kerpe Dalış Noktası",
      depth: "10-30m",
      visibility: "10-20m", 
      difficulty: "Orta",
      features: ["Duvar dalışı", "Büyük balık sürüleri", "Teknede dalış"],
      season: "Nisan-Kasım"
    },
    {
      name: "İzmit Körfezi Batığı",
      depth: "18-35m",
      visibility: "5-12m",
      difficulty: "İleri",
      features: ["Tarihi batık", "Büyük yapı", "Teknik dalış"],
      season: "Mayıs-Ekim"
    },
    {
      name: "Körfez Gece Dalışı",
      depth: "8-20m",
      visibility: "6-10m",
      difficulty: "Orta",
      features: ["Gece yaşamı", "Özel tur", "Rehberli dalış"],
      season: "Haziran-Eylül"
    }
  ]

  const whatsappMessage = `Merhaba! ${siteConfig.name} imkanları hakkında bilgi almak istiyorum.`

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-blue-100">
              İmkanlarımız
            </h1>
            <p className="text-xl md:text-2xl text-cyan-100 max-w-2xl mx-auto">
              Modern ekipmanlar ve deneyimli kadromuzla dalış tutkularınızı gerçekleştiriyoruz
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Award className="w-5 h-5 mr-2" />
                CMAS Sertifikalı
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Shield className="w-5 h-5 mr-2" />
                Güvenlik Öncelikli
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Users className="w-5 h-5 mr-2" />
                15+ Yıl Deneyim
              </Badge>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* Facilities Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tesislerimiz</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Modern dalış merkezi imkanlarımızla güvenli ve konforlu dalış deneyimi sunuyoruz
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <facility.icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="outline">{facility.badge}</Badge>
                  </div>
                  <CardTitle className="text-xl">{facility.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{facility.description}</p>
                  <div className="space-y-2">
                    {facility.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider className="rotate-180" />

      {/* Dive Spots Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-cyan-50 dark:from-slate-900 dark:to-slate-800">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Dalış Noktalarımız</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Kocaeli körfezi ve çevresindeki en güzel dalış noktalarını keşfedin
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {diveSpots.map((spot, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{spot.name}</CardTitle>
                    <Badge 
                      variant={
                        spot.difficulty === "Başlangıç" ? "default" :
                        spot.difficulty === "Orta" ? "secondary" : "destructive"
                      }
                    >
                      {spot.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Anchor className="w-4 h-4 text-blue-500" />
                      <span>Derinlik: {spot.depth}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-cyan-500" />
                      <span>Görüş: {spot.visibility}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-green-500" />
                      <span>Sezon: {spot.season}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-orange-500" />
                      <span>Su Sıcaklığı: 15-25°C</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Özellikler:</h4>
                    <div className="flex flex-wrap gap-2">
                      {spot.features.map((feature, featureIndex) => (
                        <Badge key={featureIndex} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-600 via-blue-600 to-indigo-600 text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">
              Dalış Maceranız Başlasın!
            </h2>
            <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
              İmkanlarımız ve dalış noktalarımız hakkında daha detaylı bilgi almak için bizimle iletişime geçin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-gray-100 transition-colors"
                asChild
              >
                <a 
                  href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp ile İletişim
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600 transition-colors"
                asChild
              >
                <a href="/iletisim">
                  <MapPin className="w-5 h-5 mr-2" />
                  Adres ve İletişim
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}