import Hero from "@/components/site/Hero";
import BadgeStrip from "@/components/site/BadgeStrip";
import { CourseCardV2 } from "@/components/site/CourseCardV2";
import { TestimonialsCarousel } from "@/components/site/TestimonialsCarousel";
import { DiveSpotsGrid } from "@/components/site/DiveSpotsGrid";
import { PricingComparison } from "@/components/site/PricingComparison";
import { MarineLifeShowcase } from "@/components/site/MarineLifeShowcase";
import { Button } from "@/components/ui/button";
import { WaveDivider, AnimatedWaveDivider } from "@/components/ui/wave-divider";
import Link from "next/link";

const featuredCourses = [
  {
    title: "Bir Yıldız Dalıcı",
    level: "Başlangıç",
    agency: "CMAS ⭐",
    duration: "3-4 gün",
    description: "Dalış dünyasına ilk adımınız. Temel güvenlik kuralları ve sığ su dalış teknikleri.",
    usps: [
      "Deneyimli CMAS eğitmenleri ile birebir eğitim",
      "Güvenli havuz ortamında temel becerilerin öğrenilmesi", 
      "Açık suda gerçek dalış deneyimi ve sertifika"
    ],
    priceHint: "En popüler",
    featured: true,
    href: "/egitimler"
  },
  {
    title: "İki Yıldız Dalıcı",
    level: "Orta",
    agency: "CMAS ⭐⭐",
    duration: "4-5 gün", 
    description: "Daha derin sular ve ileri teknikler. Navigasyon ve gece dalışı becerileri.",
    usps: [
      "30 metreye kadar derin su dalış eğitimi",
      "Sualtı navigasyon ve yön bulma teknikleri",
      "Gece dalışı ve düşük görüş koşulları eğitimi"
    ],
    href: "/egitimler"
  },
  {
    title: "Üç Yıldız Dalıcı", 
    level: "İleri",
    agency: "CMAS ⭐⭐⭐",
    duration: "5-6 gün",
    description: "Profesyonel seviye dalış eğitimi. Kurtarma teknikleri ve liderlik becerileri.",
    usps: [
      "Dalış kurtarma teknikleri ve acil durum müdahalesi",
      "Grup liderliği ve dalış planlaması becerileri", 
      "Eğitmen yardımcısı olmaya hazırlık programı"
    ],
    href: "/egitimler"
  },
];

export default function Page() {
  return (
    <div>
      <Hero />
      
      {/* Wave divider after hero */}
      <WaveDivider variant="top" color="secondary" height="md" className="text-background" />
      
      <BadgeStrip />
      
      {/* Animated divider before courses section */}
      <AnimatedWaveDivider height="lg" className="my-8" />
      
      {/* Featured Courses - Using CourseCardV2 */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Popüler Eğitimlerimiz
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Başlangıçtan uzman seviyeye kadar, her seviyede CMAS sertifikalı eğitimler
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course, index) => (
              <CourseCardV2 
                key={index}
                title={course.title}
                level={course.level}
                agency={course.agency}
                duration={course.duration}
                description={course.description}
                usps={course.usps}
                priceHint={course.priceHint}
                featured={course.featured}
                href={course.href}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" className="btn-enhanced">
              <Link href="/egitimler">
                Tüm Eğitimleri Görüntüle
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* Wave Divider */}
      <WaveDivider variant="both" color="primary" height="lg" />

      {/* Marine Life Showcase */}
      <MarineLifeShowcase />

      {/* Wave Divider */}
      <WaveDivider variant="both" color="secondary" height="md" />

      {/* Dive Spots Grid */}
      <DiveSpotsGrid />

      {/* Pricing Comparison */}
      <PricingComparison />
      
      {/* Bottom wave divider */}
      <WaveDivider variant="bottom" color="secondary" height="lg" />
    </div>
  );
}
