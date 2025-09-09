import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Clock, Users, Award, Download, FileText, User, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

const courses = [
  {
    title: "Bir Yıldız Dalıcı Eğitimi",
    level: "Başlangıç",
    agency: "CMAS ⭐",
    duration: "3-4 gün",
    description: "Dalış dünyasına güvenli giriş. Temel dalış becerileri ve güvenlik kuralları.",
    features: [
      "Teorik ve pratik eğitim",
      "Havuz eğitimi",
      "Açık su dalışları",
      "CMAS sertifikası"
    ],
    requirements: [
      "Minimum 14 yaş",
      "Yüzme bilmek",
      "Sağlık raporu",
      "Vesikalık fotoğraf"
    ],
    documents: "Bir Yıldız Dalıcı Eğitimi Programı",
    popular: true
  },
  {
    title: "İki Yıldız Dalıcı Eğitimi",
    level: "Orta",
    agency: "CMAS ⭐⭐",
    duration: "4-5 gün",
    description: "İleri seviye dalış teknikleri. Daha derin sular ve özel dalış türleri.",
    features: [
      "Derin su dalışı (30m)",
      "Navigasyon teknikleri",
      "Gece dalışı",
      "İleri güvenlik teknikleri"
    ],
    requirements: [
      "Bir Yıldız Dalıcı sertifikası",
      "En az 10 dalış deneyimi",
      "Sağlık raporu güncel",
      "16 yaş ve üzeri"
    ],
    documents: "İki Yıldız Dalıcı Eğitimi Programı",
    popular: false
  },
  {
    title: "Üç Yıldız Dalıcı Eğitimi",
    level: "İleri",
    agency: "CMAS ⭐⭐⭐",
    duration: "5-6 gün",
    description: "Profesyonel seviye eğitim. Kurtarma teknikleri ve dalış liderliği.",
    features: [
      "Kurtarma teknikleri",
      "Dalış liderliği",
      "Acil durum müdahalesi",
      "Grup yönetimi"
    ],
    requirements: [
      "İki Yıldız Dalıcı sertifikası",
      "En az 25 dalış deneyimi",
      "İlk yardım sertifikası",
      "18 yaş ve üzeri"
    ],
    documents: "Üç Yıldız Dalıcı Eğitimi Programı",
    popular: false
  },
  {
    title: "Donanımlı Dalış Eğitimi",
    level: "Profesyonel",
    agency: "CMAS",
    duration: "7-10 gün",
    description: "Profesyonel donanımlı dalış teknikleri. İş dalışı ve teknik dalış.",
    features: [
      "Donanımlı dalış teknikleri",
      "İş dalışı uygulamaları",
      "Teknik ekipman kullanımı",
      "Profesyonel sertifika"
    ],
    requirements: [
      "Üç Yıldız Dalıcı sertifikası",
      "En az 50 dalış deneyimi",
      "Detaylı sağlık raporu",
      "21 yaş ve üzeri"
    ],
    documents: "Donanımlı Dalış Talimatı",
    popular: false
  }
];

const requiredDocuments = [
  "1 Adet vesikalık fotoğraf (En az 96 dpi ve 140 x 192 Pixels)",
  "Donanımlı Dalış Sağlık Bildirim Formu",
  "Sportif Dalış Anlaşması",
  "Kimlik fotokopisi",
  "E-Posta adresi",
  "Meslek bilgisi",
  "Telefon numarası"
];

export default function EgitimlerPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-primary to-brand-secondary text-white py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">
              CMAS Dalış Eğitimleri
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Başlangıçtan profesyonel seviyeye kadar CMAS standartlarında dalış eğitimleri. 
              Deneyimli eğitmenlerle güvenli öğrenme.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-2">
            {courses.map((course, index) => (
              <Card key={index} className="relative overflow-hidden hover:shadow-xl transition-shadow">
                {course.popular && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-brand-accent text-white">
                      En Popüler
                    </Badge>
                  </div>
                )}
                
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">{course.agency}</Badge>
                    <Badge variant="secondary">{course.level}</Badge>
                  </div>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      Küçük grup
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Eğitim İçeriği:</h4>
                    <ul className="space-y-1">
                      {course.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <Award className="h-3 w-3 text-brand-secondary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Gereksinimler:</h4>
                    <ul className="space-y-1">
                      {course.requirements.map((req, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <User className="h-3 w-3 text-brand-secondary" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                
                <CardFooter className="flex gap-2">
                  <Button asChild className="flex-1">
                    <a href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent(`Merhaba, ${course.title} hakkında bilgi almak istiyorum.`)}`}>
                      <Phone className="mr-2 h-4 w-4" />
                      Bilgi Al
                    </a>
                  </Button>
                  <Button variant="outline" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 bg-neutral-bgMuted">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-heading text-center mb-8">
              Gerekli Belgeler
            </h2>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Eğitime Başlamak İçin Gerekli Belgeler
                </CardTitle>
                <CardDescription>
                  Eğitime katılabilmek için aşağıdaki belgeleri hazırlamanız gerekmektedir.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {requiredDocuments.map((doc, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-brand-secondary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-medium text-brand-primary">{index + 1}</span>
                      </div>
                      <span className="text-gray-700">{doc}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button variant="outline" className="flex-1">
                  <Download className="mr-2 h-4 w-4" />
                  Sağlık Bildirim Formu
                </Button>
                <Button variant="outline" className="flex-1">
                  <Download className="mr-2 h-4 w-4" />
                  Sportif Dalış Anlaşması
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold font-heading text-center mb-8">
              Sık Sorulan Sorular
            </h2>
            
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1">
                <AccordionTrigger>Dalış eğitimi için yaş sınırı var mı?</AccordionTrigger>
                <AccordionContent>
                  Bir Yıldız Dalıcı eğitimi için minimum 14 yaş gereklidir. Her seviye için farklı yaş gereksinimleri bulunmaktadır.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2">
                <AccordionTrigger>Yüzme bilmem gerekir mi?</AccordionTrigger>
                <AccordionContent>
                  Evet, dalış eğitimi için temel yüzme bilgisi şarttır. Su içinde rahat hareket edebilmelisiniz.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3">
                <AccordionTrigger>Eğitim ne kadar sürer?</AccordionTrigger>
                <AccordionContent>
                  Eğitim süreleri seviyeye göre değişir. Bir Yıldız Dalıcı eğitimi 3-4 gün, üst seviyeler daha uzun sürmektedir.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-4">
                <AccordionTrigger>Sertifika geçerli mi?</AccordionTrigger>
                <AccordionContent>
                  CMAS sertifikaları uluslararası geçerliliğe sahiptir ve dünya çapında kabul edilir.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}