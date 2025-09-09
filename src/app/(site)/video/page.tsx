import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Youtube, Play, Eye, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

const featuredVideos = [
  {
    title: "Bir Yıldız Dalıcı Eğitimi Tanıtımı",
    description: "CMAS Bir Yıldız Dalıcı eğitiminin detayları ve neler öğreneceğiniz.",
    duration: "5:30",
    views: "2.1K",
    category: "Eğitim"
  },
  {
    title: "Güvenli Dalış Teknikleri",
    description: "Dalış güvenliği hakkında bilmeniz gereken temel kurallar ve teknikler.",
    duration: "8:45",
    views: "3.5K",
    category: "Güvenlik"
  },
  {
    title: "Donanım Kontrolü ve Bakımı",
    description: "Dalış ekipmanlarınızın kontrolü ve bakımı nasıl yapılır?",
    duration: "6:20",
    views: "1.8K",
    category: "Ekipman"
  },
  {
    title: "Su Altı Navigasyonu",
    description: "Su altında yön bulmak ve navigasyon teknikleri.",
    duration: "7:15",
    views: "2.9K",
    category: "Teknik"
  }
];

export default function VideoPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-primary to-brand-secondary text-white py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">
              Eğitim Videoları
            </h1>
            <p className="text-xl text-white/90 leading-relaxed mb-8">
              Dalış eğitimi ve teknikleri hakkında kapsamlı video içeriklerimizi izleyin. 
              YouTube kanalımızda daha fazla video bulabilirsiniz.
            </p>
            <Button asChild size="lg" variant="secondary" className="bg-white text-brand-primary hover:bg-white/90">
              <a href={siteConfig.youtubeChannelUrl} target="_blank" rel="noopener noreferrer">
                <Youtube className="mr-2 h-5 w-5" />
                YouTube Kanalımızı Ziyaret Edin
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Videos */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading text-neutral-text mb-4">
              Öne Çıkan Videolar
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dalış eğitimi ve güvenlik teknikleri hakkında hazırladığımız videolar
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {featuredVideos.map((video, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative bg-gradient-to-br from-brand-primary to-brand-secondary h-48 flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="relative z-10 text-center text-white">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                      <Play className="h-8 w-8 text-white ml-1" />
                    </div>
                    <Badge variant="secondary" className="bg-white/20 text-white">
                      {video.category}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="group-hover:text-brand-primary transition-colors">
                    {video.title}
                  </CardTitle>
                  <CardDescription>
                    {video.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {video.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {video.views} görüntülenme
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <a href={siteConfig.youtubeChannelUrl} target="_blank" rel="noopener noreferrer">
                <Youtube className="mr-2 h-5 w-5" />
                Tüm Videoları Görüntüle
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Video Categories */}
      <section className="py-16 bg-neutral-bgMuted">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-heading text-center mb-8">
              Video Kategorileri
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {["Eğitim", "Güvenlik", "Ekipman", "Teknik"].map((category, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-brand-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Youtube className="h-6 w-6 text-brand-secondary" />
                    </div>
                    <CardTitle className="text-lg">{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      {category} kategorisindeki videolarımızı izleyin
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <div className="bg-gradient-to-r from-brand-primary to-brand-secondary rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl font-bold font-heading mb-4">
              Daha Fazla İçerik İçin
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              YouTube kanalımızda dalış eğitimi, güvenlik teknikleri ve ekipman incelemeleri 
              hakkında düzenli olarak yeni videolar yayınlıyoruz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="bg-white text-brand-primary hover:bg-white/90">
                <a href={siteConfig.youtubeChannelUrl} target="_blank" rel="noopener noreferrer">
                  <Youtube className="mr-2 h-5 w-5" />
                  Abone Ol
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-primary">
                <a href={`https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent("Merhaba, dalış eğitimleri hakkında bilgi almak istiyorum.")}`}>
                  Eğitim Bilgisi Al
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
