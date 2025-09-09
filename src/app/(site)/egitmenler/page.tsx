import { InstructorCard } from "@/components/site/InstructorCard"
import { WaveDivider } from "@/components/ui/wave-divider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Users, 
  Award, 
  Target, 
  MessageCircle,
  Star,
  Trophy,
  GraduationCap
} from "lucide-react"

// Eğitmen verilerini burada tanımlayalım (ileride API'dan gelecek)
const instructors = [
  {
    name: "Ekrem Birol",
    title: "Baş Eğitmen",
    role: "head_instructor",
    certifications: ["CMAS 3 Yıldız Eğitmen", "PADI Master Instructor", "EFR Instructor"],
    experience: "15+ yıl",
    specialties: ["Derin Dalış", "Kurtarma", "Teknik Dalış", "Sualtı Fotoğrafçılık"],
    languages: ["Türkçe", "İngilizce"],
    phone: "+90 532 261 56 56",
    email: "ekrem.birol@hotmail.com",
    featured: true,
    bio: "15 yılı aşkın deneyimi ile dalış eğitimi alanında uzman. CMAS ve PADI sertifikasyonları ile yüzlerce dalıcıyı eğitmiştir."
  },
  {
    name: "Barış Karakaş",
    title: "CMAS 3 Yıldız Eğitmen",
    role: "instructor",
    certifications: ["CMAS 3 Yıldız Eğitmen", "EFR Instructor", "Nitrox Instructor"],
    experience: "8+ yıl",
    specialties: ["Gece Dalışı", "Navigasyon", "Nitrox", "Başlangıç Eğitimleri"],
    languages: ["Türkçe", "İngilizce"],
    phone: "+90 532 261 56 56",
    email: "info@vatoz-dalis-merkezi.com",
    featured: true,
    bio: "8 yıllık deneyimi ile özellikle başlangıç seviyesi dalıcıların eğitiminde uzman. Sabırlı ve anlayışlı yaklaşımı ile tanınır."
  }
]

const stats = [
  {
    icon: Trophy,
    value: "500+",
    label: "Sertifikalı Dalıcı",
    description: "Eğitmenlerimiz tarafından yetiştirilen"
  },
  {
    icon: Award,
    value: "23+",
    label: "Yıl Deneyim",
    description: "Toplam eğitim deneyimi"
  },
  {
    icon: Star,
    value: "100%",
    label: "Başarı Oranı",
    description: "Eğitim memnuniyeti"
  },
  {
    icon: Users,
    value: "4",
    label: "Maksimum Grup",
    description: "Kişiselleştirilmiş eğitim"
  }
]

export default function EgitmenlerPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-brand-primary-50 to-background">
        <div className="container">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <GraduationCap className="mr-2 h-4 w-4" />
              Deneyimli Kadro
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6">
              Eğitmenlerimiz
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              CMAS ve PADI sertifikalı, deneyimli eğitmenlerimizle güvenli ve keyifli dalış eğitimi alın. 
              Her seviyede kişiselleştirilmiş yaklaşım ve küçük grup eğitimleri.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-lg bg-white shadow-sm border border-border">
                <stat.icon className="h-8 w-8 text-brand-primary-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-brand-primary-600 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* Instructors Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Eğitmen Kadromuz
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Her biri alanında uzman, sertifikalı eğitmenlerimizle tanışın
            </p>
          </div>

          {/* Instructor Cards */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto mb-16">
            {instructors.map((instructor, index) => (
              <InstructorCard 
                key={index}
                instructor={instructor}
                slug={instructor.name.toLowerCase().replace(/\s+/g, '-').replace('ş', 's').replace('ç', 'c').replace('ğ', 'g').replace('ı', 'i').replace('ö', 'o').replace('ü', 'u')}
              />
            ))}
          </div>

          {/* Why Choose Our Instructors */}
          <div className="bg-gradient-to-r from-brand-primary-50 to-brand-secondary-50 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Neden Bizim Eğitmenlerimiz?
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Eğitmenlerimizi özel kılan özellikler
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="text-center p-6">
                <div className="w-12 h-12 bg-brand-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  Uluslararası Sertifikalar
                </h4>
                <p className="text-sm text-muted-foreground">
                  CMAS ve PADI sertifikasyonları ile dünya standartlarında eğitim
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-12 h-12 bg-brand-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  Küçük Gruplar
                </h4>
                <p className="text-sm text-muted-foreground">
                  Maksimum 4 kişilik gruplarla kişiselleştirilmiş eğitim deneyimi
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-12 h-12 bg-brand-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  Güvenlik Odaklı
                </h4>
                <p className="text-sm text-muted-foreground">
                  Güvenlik prosedürleri ve acil durum eğitimleri önceliğimiz
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Eğitmenlerimizle Tanışmaya Hazır mısınız?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Hangi eğitmenimizin size uygun olduğunu öğrenmek için hemen iletişime geçin
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-enhanced">
                <a href="https://wa.me/905322615656?text=Merhaba,%20eğitmenleriniz%20hakkında%20bilgi%20almak%20istiyorum.">
                  <MessageCircle className="mr-2 h-5 w-5 text-green-500" />
                  WhatsApp'tan Yaz
                </a>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="btn-enhanced">
                <a href="tel:+905322615656">
                  Hemen Ara: 0532 261 56 56
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}