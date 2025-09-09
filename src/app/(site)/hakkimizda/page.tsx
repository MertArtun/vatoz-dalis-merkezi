import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Award, Heart, Users } from "lucide-react";

export default function HakkimizdaPage() {
  const values = [
    {
      icon: Shield,
      title: "Güvenlik",
      description: "Güvenlik standardlarımızdan asla ödün vermiyoruz. Tüm ekipmanlarımız düzenli olarak kontrol edilir."
    },
    {
      icon: Award,
      title: "Kalite",
      description: "PADI ve CMAS standartlarında eğitim veriyoruz. Sertifikalı eğitmenlerle profesyonel hizmet."
    },
    {
      icon: Heart,
      title: "Tutku",
      description: "Dalış tutkumuzü sizlerle paylaşıyor, deniz sevgisini yeni nesillere aktarıyoruz."
    },
    {
      icon: Users,
      title: "Küçük Gruplar",
      description: "Kişiselleştirilmiş eğitim için küçük gruplarla çalışıyor, herkese özel ilgi gösteriyoruz."
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-primary to-brand-secondary text-white py-20">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">
              Hakkımızda
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Vatoz Dalış Merkezi olarak, güvenli ve kaliteli dalış eğitimi sunmayı misyon edinmiş, 
              deniz sevgisini paylaşan bir ekibiz.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold font-heading text-neutral-text mb-6">
                Misyonumuz
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Dalış sporunu güvenli, eğlenceli ve erişilebilir kılmak. Her seviyeden dalıcıya 
                en yüksek kalitede eğitim sunarak, sualtı dünyasının güzelliklerini keşfetmelerini sağlamak.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Çevre bilinci yüksek, sorumlu dalıcılar yetiştirerek denizlerimizi korumaya 
                katkıda bulunuyoruz.
              </p>
            </div>
            <div className="bg-gradient-to-br from-brand-secondary/10 to-brand-primary/10 p-8 rounded-2xl">
              <h3 className="text-xl font-semibold text-brand-primary mb-4">
                Güvenlik Standartlarımız
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <Badge variant="secondary" className="w-8 h-8 rounded-full flex items-center justify-center p-0">
                    ✓
                  </Badge>
                  <span>PADI & CMAS sertifikalı eğitmenler</span>
                </li>
                <li className="flex items-center gap-3">
                  <Badge variant="secondary" className="w-8 h-8 rounded-full flex items-center justify-center p-0">
                    ✓
                  </Badge>
                  <span>Düzenli ekipman bakımı</span>
                </li>
                <li className="flex items-center gap-3">
                  <Badge variant="secondary" className="w-8 h-8 rounded-full flex items-center justify-center p-0">
                    ✓
                  </Badge>
                  <span>Küçük grup eğitimleri (max 4 kişi)</span>
                </li>
                <li className="flex items-center gap-3">
                  <Badge variant="secondary" className="w-8 h-8 rounded-full flex items-center justify-center p-0">
                    ✓
                  </Badge>
                  <span>Acil durum protokolleri</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-neutral-bgMuted">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading text-neutral-text mb-4">
              Değerlerimiz
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Vatoz Dalış Merkezi'ni farklı kılan değerler
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 bg-brand-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-brand-secondary" />
                    </div>
                    <CardTitle className="text-lg">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-16">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold font-heading text-neutral-text mb-6">
              Deneyimimiz
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-brand-primary mb-2">10+</div>
                <div className="text-gray-600">Yıl Deneyim</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-brand-primary mb-2">500+</div>
                <div className="text-gray-600">Sertifikalı Dalıcı</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-brand-primary mb-2">1000+</div>
                <div className="text-gray-600">Güvenli Dalış</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}