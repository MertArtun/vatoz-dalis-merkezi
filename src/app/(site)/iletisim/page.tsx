import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WaveDivider } from "@/components/ui/wave-divider"
import { siteConfig } from "@/config/site"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Youtube,
  Calendar,
  Car,
  Bus,
  Navigation,
  Info,
  CheckCircle,
  AlertCircle,
  Users,
  Shield,
  Award
} from "lucide-react"

export default function IletisimPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefon",
      value: siteConfig.phone,
      action: `tel:${siteConfig.phone}`,
      description: "Hemen arayın, sorularınızı yanıtlayalım"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: siteConfig.whatsapp,
      action: `https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent(siteConfig.defaultWhatsappText)}`,
      description: "7/24 WhatsApp desteği"
    },
    {
      icon: Mail,
      title: "E-posta",
      value: siteConfig.email,
      action: `mailto:${siteConfig.email}`,
      description: "Detaylı bilgi için e-posta gönderin"
    },
    {
      icon: Youtube,
      title: "YouTube",
      value: "Eğitim Videoları",
      action: siteConfig.youtubeChannelUrl,
      description: "Dalış teknikleri ve eğitim videoları"
    }
  ]

  const workingHours = [
    { day: "Pazartesi", hours: "09:00 - 18:00", status: "Açık" },
    { day: "Salı", hours: "09:00 - 18:00", status: "Açık" },
    { day: "Çarşamba", hours: "09:00 - 18:00", status: "Açık" },
    { day: "Perşembe", hours: "09:00 - 18:00", status: "Açık" },
    { day: "Cuma", hours: "09:00 - 18:00", status: "Açık" },
    { day: "Cumartesi", hours: "08:00 - 20:00", status: "Açık" },
    { day: "Pazar", hours: "08:00 - 20:00", status: "Açık" }
  ]

  const directions = [
    {
      method: "Araç",
      icon: Car,
      instructions: "D-100 Karayolu üzerinden Körfez çıkışı. Şirinyalı mahallesi yönünde ilerleyerek Bağdatlı Caddesi'nde yer alıyoruz.",
      duration: "İstanbul'dan 1.5 saat",
      parking: "Ücretsiz otopark mevcut"
    },
    {
      method: "Toplu Taşıma",
      icon: Bus,
      instructions: "İzmit merkez'den Körfez dolmuşları ile ulaşabilirsiniz. Şirinyalı durağında inerek 5 dakika yürüyüş.",
      duration: "İzmit'ten 30 dakika",
      parking: "Dolmuş güzergahında"
    }
  ]

  const importantNotes = [
    "Dalış eğitimleri için rezervasyon gereklidir",
    "Sağlık raporu ve gerekli belgelerinizi unutmayın",
    "Hava koşulları dalış programını etkileyebilir",
    "Gece dalışları için önceden bilgilendirme yapılır",
    "Grup indirimleri için lütfen iletişime geçin"
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-blue-100">
              İletişim
            </h1>
            <p className="text-xl md:text-2xl text-cyan-100 max-w-2xl mx-auto">
              Dalış maceranıza başlamak için bizimle iletişime geçin
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Clock className="w-5 h-5 mr-2" />
                7/24 WhatsApp
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Users className="w-5 h-5 mr-2" />
                Hızlı Yanıt
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Shield className="w-5 h-5 mr-2" />
                Güvenilir
              </Badge>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* Contact Methods */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Bize Ulaşın</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Size en uygun iletişim yöntemini seçin, hemen yanıtlayalım
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((contact, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <contact.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{contact.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="font-semibold text-lg">{contact.value}</p>
                  <p className="text-sm text-muted-foreground">{contact.description}</p>
                  <Button 
                    className="w-full" 
                    asChild
                  >
                    <a 
                      href={contact.action}
                      target={contact.title === "WhatsApp" || contact.title === "YouTube" ? "_blank" : undefined}
                      rel={contact.title === "WhatsApp" || contact.title === "YouTube" ? "noopener noreferrer" : undefined}
                    >
                      {contact.title === "YouTube" ? "İzle" : "İletişim Kur"}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider className="rotate-180" />

      {/* Location & Hours */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-cyan-50 dark:from-slate-900 dark:to-slate-800">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Address & Map */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-blue-600" />
                  Adresimiz
                </h3>
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-lg">{siteConfig.name}</h4>
                        <p className="text-muted-foreground">{siteConfig.address.full}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-semibold">Mahalle:</span>
                          <p>{siteConfig.address.neighborhood}</p>
                        </div>
                        <div>
                          <span className="font-semibold">İlçe:</span>
                          <p>{siteConfig.address.district}</p>
                        </div>
                        <div>
                          <span className="font-semibold">Şehir:</span>
                          <p>{siteConfig.address.city}</p>
                        </div>
                        <div>
                          <span className="font-semibold">Posta Kodu:</span>
                          <p>{siteConfig.address.postalCode}</p>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        asChild
                      >
                        <a 
                          href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.address.full)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Navigation className="w-4 h-4 mr-2" />
                          Google Maps'te Aç
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Directions */}
              <div>
                <h3 className="text-2xl font-bold mb-6">Ulaşım</h3>
                <div className="space-y-4">
                  {directions.map((direction, index) => (
                    <Card key={index}>
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-3 text-lg">
                          <direction.icon className="w-5 h-5 text-blue-600" />
                          {direction.method}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <p className="text-sm">{direction.instructions}</p>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Süre: {direction.duration}</span>
                          <span>{direction.parking}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Working Hours & Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Clock className="w-6 h-6 text-blue-600" />
                  Çalışma Saatleri
                </h3>
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      {workingHours.map((schedule, index) => (
                        <div key={index} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                          <span className="font-medium">{schedule.day}</span>
                          <div className="text-right">
                            <span className="block text-sm">{schedule.hours}</span>
                            <Badge 
                              variant="default" 
                              className="mt-1 text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                            >
                              {schedule.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Important Notes */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Info className="w-6 h-6 text-blue-600" />
                  Önemli Bilgiler
                </h3>
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      {importantNotes.map((note, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{note}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Stats */}
              <div>
                <h3 className="text-2xl font-bold mb-6">Neden Bizi Seçmelisiniz?</h3>
                <div className="grid grid-cols-1 gap-4">
                  <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Award className="w-8 h-8 text-blue-600" />
                        <div>
                          <h4 className="font-semibold">15+ Yıl Deneyim</h4>
                          <p className="text-sm text-muted-foreground">Güvenilir ve deneyimli eğitmen kadrosu</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Users className="w-8 h-8 text-teal-600" />
                        <div>
                          <h4 className="font-semibold">500+ Mezun Dalıcı</h4>
                          <p className="text-sm text-muted-foreground">Başarılı eğitim geçmişi</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Shield className="w-8 h-8 text-indigo-600" />
                        <div>
                          <h4 className="font-semibold">%100 Güvenlik</h4>
                          <p className="text-sm text-muted-foreground">Hiç kaza olmayan güvenli eğitim</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-600 via-blue-600 to-indigo-600 text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">
              Hazır mısınız?
            </h2>
            <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
              Dalış maceranıza bugün başlayın. Size en uygun eğitim programını birlikte belirleyelim.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-gray-100 transition-colors"
                asChild
              >
                <a 
                  href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent("Merhaba! Dalış eğitimi hakkında bilgi almak istiyorum.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Hemen İletişime Geç
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600 transition-colors"
                asChild
              >
                <a href="/egitimler">
                  <Calendar className="w-5 h-5 mr-2" />
                  Eğitim Programları
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}