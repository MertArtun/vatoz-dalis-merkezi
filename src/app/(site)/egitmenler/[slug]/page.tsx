import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { WaveDivider } from "@/components/ui/wave-divider"
import {
  MessageCircle,
  Phone,
  Mail,
  Award,
  Clock,
  Languages,
  Star,
  GraduationCap,
  Target,
  Users,
  CheckCircle,
  Calendar
} from "lucide-react"

// Instructor type definition
interface Instructor {
  name: string
  title: string
  role: string
  certifications: string[]
  experience: string
  specialties: string[]
  languages: string[]
  phone: string
  email: string
  image?: string
  featured?: boolean
  bio: string
  fullBio: string
  achievements: string[]
  courses: string[]
  specialtyDetails?: Record<string, string>
  availability?: Record<string, string> | Array<{day: string, hours: string}>
  philosophy?: string
}

// Eğitmen verilerini burada tanımlayalım (ileride API'dan gelecek)
const instructors: Record<string, Instructor> = {
  "ekrem-birol": {
    name: "Ekrem Birol",
    title: "Baş Eğitmen",
    role: "head_instructor",
    certifications: ["CMAS 3 Yıldız Eğitmen", "PADI Master Instructor", "EFR Instructor"],
    experience: "15+ yıl",
    specialties: ["Derin Dalış", "Kurtarma", "Teknik Dalış", "Sualtı Fotoğrafçılık"],
    languages: ["Türkçe", "İngilizce"],
    phone: "+90 532 261 56 56",
    email: "ekrem.birol@hotmail.com",
    image: "/instructors/ekrem-birol.jpg",
    featured: true,
    bio: "15 yılı aşkın deneyimi ile dalış eğitimi alanında uzman. CMAS ve PADI sertifikasyonları ile yüzlerce dalıcıyı eğitmiştir.",
    fullBio: "Dalış dünyasında 15 yılı aşkın deneyime sahip Ekrem Birol, Vatoz Dalış Merkezi'nin kurucusu ve baş eğitmenidir. CMAS 3 Yıldız Eğitmen ve PADI Master Instructor sertifikalarına sahiptir.",
    achievements: [
      "500+ sertifikalı dalıcı yetiştirdi",
      "Ulusal dalış yarışmalarında hakem",
      "Dalış güvenliği seminerlerinde konuşmacı",
      "Sualtı temizlik projelerinde lider"
    ],
    courses: [
      "Bir Yıldız Dalıcı (CMAS 1*)",
      "İki Yıldız Dalıcı (CMAS 2*)",
      "Üç Yıldız Dalıcı (CMAS 3*)",
      "Kurtarma Dalıcısı",
      "Dalış Rehberi",
      "Eğitmen Adayı"
    ],
    specialtyDetails: {
      "Derin Dalış": "40 metreye kadar güvenli derin dalış teknikleri, dekompresyon prosedürleri, acil durum yönetimi",
      "Kurtarma": "Sualtı kurtarma teknikleri, ilk yardım ve CPR, acil müdahale prosedürleri",
      "Teknik Dalış": "Nitrox dalışları, Trimix eğitimleri, dekompresyon dalışları",
      "Sualtı Fotoğrafçılık": "Temel fotoğraf teknikleri, sualtı ekipman kullanımı, kompozisyon ve ışık yönetimi"
    }
  },
  "baris-karakas": {
    name: "Barış Karakaş", 
    title: "CMAS 3 Yıldız Eğitmen",
    role: "instructor",
    certifications: ["CMAS 3 Yıldız Eğitmen", "EFR Instructor", "Nitrox Instructor"],
    experience: "8+ yıl",
    specialties: ["Gece Dalışı", "Navigasyon", "Nitrox", "Başlangıç Eğitimleri"],
    languages: ["Türkçe", "İngilizce"],
    phone: "+90 532 261 56 56",
    email: "info@vatoz-dalis-merkezi.com",
    image: "/instructors/baris-karakas.jpg",
    featured: true,
    bio: "8 yıllık deneyimi ile özellikle başlangıç seviyesi dalıcıların eğitiminde uzman. Sabırlı ve anlayışlı yaklaşımı ile tanınır.",
    fullBio: "8 yıllık dalış deneyimine sahip Barış Karakaş, özellikle başlangıç seviyesi dalıcıların eğitiminde uzmanlaşmıştır. CMAS 3 Yıldız Eğitmen sertifikasına sahip olup, sabırlı ve sistematik eğitim yaklaşımı ile dalıcılardan büyük takdir görür.",
    achievements: [
      "200+ başarılı sertifikasyon",
      "Özel gece dalış turları organizasyonu",
      "Dalış kulübü gençlik koordinatörü",
      "Güvenlik eğitimleri düzenleme"
    ],
    courses: [
      "Bir Yıldız Dalıcı (CMAS 1*)",
      "İki Yıldız Dalıcı (CMAS 2*)",
      "Üç Yıldız Dalıcı (CMAS 3*)",
      "Gece Dalışı Uzmanlığı",
      "Nitrox Dalıcısı",
      "Sualtı Navigasyonu"
    ],
    specialtyDetails: {
      "Gece Dalışı": "Gece dalış teknikleri, sualtı fenerleri kullanımı, gece dalış planlaması, güvenlik önlemleri",
      "Navigasyon": "Pusula kullanımı, doğal navigasyon teknikleri, dalış planlaması, yön bulma teknikleri",
      "Nitrox": "Zenginleştirilmiş hava karışımları, Nitrox hesaplamaları, güvenlik prosedürleri, ekipman bakımı",
      "Başlangıç Eğitimleri": "Bir Yıldız Dalıcı eğitimi, havuz eğitimleri, teorik ders sunumları, güvenlik prosedürleri"
    },
    availability: {
      "Hafta içi": "14:00 - 20:00",
      "Hafta sonu": "09:00 - 18:00", 
      "Gece dalışları": "Cumartesi akşamları"
    },
    philosophy: "Her dalıcının kendi hızında öğrenmesi önemlidir. Güvenlik hiçbir zaman acele ile feda edilmemelidir. Sabırla ve doğru tekniklerle herkes mükemmel bir dalıcı olabilir."
  }
}

interface InstructorDetailPageProps {
  params: {
    slug: string
  }
}

export default function InstructorDetailPage({ params }: InstructorDetailPageProps) {
  const instructor = instructors[params.slug as keyof typeof instructors]
  
  if (!instructor) {
    notFound()
  }

  const isHeadInstructor = instructor.role === "head_instructor"
  const whatsappMessage = `Merhaba ${instructor.name}, dalış eğitimi hakkında bilgi almak istiyorum.`
  const whatsappUrl = `https://wa.me/905322615656?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-brand-primary-50 to-background relative overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Profile Image */}
              <div className="relative">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-brand-primary-400 to-brand-primary-600 flex items-center justify-center shadow-2xl">
                  {instructor.image ? (
                    <img 
                      src={instructor.image} 
                      alt={instructor.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <GraduationCap className="w-24 h-24 text-white" />
                  )}
                </div>
                {isHeadInstructor && (
                  <div className="absolute -top-4 -right-4 bg-brand-accent-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    <Star className="inline w-4 h-4 mr-1" />
                    BAŞ EĞİTMEN
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 text-center lg:text-left">
                <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-4">
                  {instructor.name}
                </h1>
                <p className="text-xl text-brand-primary-600 font-medium mb-4">
                  {instructor.title}
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {instructor.fullBio}
                </p>

                {/* Quick Stats */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-brand-secondary-600" />
                    <span className="font-medium">{instructor.experience} deneyim</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Languages className="h-4 w-4 text-brand-secondary-600" />
                    <span className="font-medium">{instructor.languages.join(", ")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Award className="h-4 w-4 text-brand-secondary-600" />
                    <span className="font-medium">{instructor.certifications.length} sertifika</span>
                  </div>
                </div>

                {/* Contact Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                  <Button asChild size="lg" className="btn-enhanced">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-5 w-5 text-green-500" />
                      WhatsApp ile İletişim
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="btn-enhanced">
                    <a href={`tel:${instructor.phone}`}>
                      <Phone className="mr-2 h-5 w-5" />
                      Hemen Ara
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* Main Content */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Certifications */}
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Award className="h-6 w-6 text-brand-primary-500" />
                    Sertifikalar & Yetkinlikler
                  </h2>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    {instructor.certifications.map((cert, index) => (
                      <div key={index} className="flex items-center gap-3 p-4 bg-brand-primary-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-brand-primary-500 flex-shrink-0" />
                        <span className="font-medium">{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Specialties */}
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Target className="h-6 w-6 text-brand-secondary-500" />
                    Uzmanlık Alanları
                  </h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {instructor.specialties.map((specialty, index) => (
                      <div key={index} className="border-l-4 border-brand-secondary-400 pl-6">
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {specialty}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {instructor.specialtyDetails?.[specialty] || `${specialty} alanında uzman eğitim ve rehberlik.`}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Courses */}
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-brand-accent-500" />
                    Verdiği Kurslar
                  </h2>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 md:grid-cols-2">
                    {instructor.courses.map((course, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-brand-accent-50 rounded-lg">
                        <Badge variant="accent" className="flex-shrink-0">
                          {index + 1}
                        </Badge>
                        <span className="text-sm font-medium">{course}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Star className="h-6 w-6 text-yellow-500" />
                    Başarılar & Deneyim
                  </h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {instructor.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Philosophy (if exists) */}
              {instructor.philosophy && (
                <Card className="bg-gradient-to-r from-brand-primary-50 to-brand-secondary-50">
                  <CardContent className="p-8">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-foreground mb-4">
                        Eğitim Felsefesi
                      </h3>
                      <blockquote className="text-lg text-muted-foreground italic leading-relaxed">
                        "{instructor.philosophy}"
                      </blockquote>
                      <div className="text-sm text-brand-primary-600 font-medium mt-4">
                        — {instructor.name}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <Card>
                <CardHeader>
                  <h3 className="text-xl font-bold">İletişim Bilgileri</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-brand-secondary-600" />
                    <a href={`tel:${instructor.phone}`} className="text-brand-primary-600 hover:underline">
                      {instructor.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-brand-secondary-600" />
                    <a href={`mailto:${instructor.email}`} className="text-brand-primary-600 hover:underline">
                      {instructor.email}
                    </a>
                  </div>
                  
                  <div className="pt-4 space-y-3">
                    <Button asChild className="w-full btn-enhanced">
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4 text-green-500" />
                        WhatsApp ile Yaz
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="w-full btn-enhanced">
                      <a href={`tel:${instructor.phone}`}>
                        <Phone className="mr-2 h-4 w-4" />
                        Hemen Ara
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Availability (if exists) */}
              {instructor.availability && (
                <Card>
                  <CardHeader>
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Müsaitlik
                    </h3>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(instructor.availability).map(([day, time], index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="font-medium text-sm">{day}:</span>
                          <span className="text-sm text-muted-foreground">{time}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <h3 className="text-xl font-bold">Hızlı Bilgiler</h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Deneyim:</span>
                      <Badge variant="secondary">{instructor.experience}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Sertifika Sayısı:</span>
                      <Badge variant="secondary">{instructor.certifications.length}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Uzmanlık Alanı:</span>
                      <Badge variant="secondary">{instructor.specialties.length}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Dil:</span>
                      <Badge variant="secondary">{instructor.languages.length}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
