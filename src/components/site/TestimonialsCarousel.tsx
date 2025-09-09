"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  course: string;
  rating: number;
  content: string;
  avatar?: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ahmet Kaya",
    location: "İstanbul",
    course: "Bir Yıldız Dalıcı",
    rating: 5,
    content: "Harika bir deneyimdi! Eğitmenler çok sabırlı ve profesyonel. İlk defa dalış yapıyordum ama kendimi çok güvende hissettim.",
    date: "2024-08-15"
  },
  {
    id: 2,
    name: "Elif Yılmaz",
    location: "Ankara",
    course: "İki Yıldız Dalıcı",
    rating: 5,
    content: "Küçük grup eğitimi gerçekten fark yaratıyor. Herkesin ihtiyacına özel yaklaşım ve mükemmel ekipman kalitesi.",
    date: "2024-07-22"
  },
  {
    id: 3,
    name: "Mehmet Özkan",
    location: "İzmir",
    course: "Üç Yıldız Dalıcı",
    rating: 5,
    content: "Teorik bilgiler ve pratik uygulamalar mükemmel dengede. CMAS standartlarında kaliteli bir eğitim aldım.",
    date: "2024-06-10"
  },
  {
    id: 4,
    name: "Zeynep Demir",
    location: "Antalya",
    course: "Donanımlı Dalış",
    rating: 5,
    content: "Profesyonel seviye eğitim. İş dalışı için gerekli tüm teknik bilgileri öğrendim. Kesinlikle tavsiye ederim.",
    date: "2024-05-18"
  },
  {
    id: 5,
    name: "Can Arslan",
    location: "Bursa",
    course: "Bir Yıldız Dalıcı",
    rating: 5,
    content: "Güvenlik her şeyden önce geliyor burada. Ekipman kontrollerinden dalış planlamasına kadar her detay mükemmel.",
    date: "2024-04-25"
  }
];

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play functionality
  useEffect(() => {
    if (!isHovered) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 4000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isHovered]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-16 bg-gradient-to-r from-muted/50 to-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            Öğrencilerimizin Deneyimleri
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Binlerce kişi Vatoz Dalış Merkezi ile güvenle suya adım attı
          </p>
        </div>

        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Navigation Buttons */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow-lg"
            onClick={prevTestimonial}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow-lg"
            onClick={nextTestimonial}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          {/* Testimonial Cards */}
          <div className="overflow-hidden px-12">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <Card className="mx-auto max-w-2xl card-enhanced">
                    <CardContent className="p-8">
                      {/* Quote Icon */}
                      <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-brand-secondary-100 rounded-full flex items-center justify-center">
                          <Quote className="h-6 w-6 text-brand-secondary-600" />
                        </div>
                      </div>

                      {/* Content */}
                      <blockquote className="text-lg text-center leading-relaxed mb-6">
                        "{testimonial.content}"
                      </blockquote>

                      {/* Rating */}
                      <div className="flex justify-center mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < testimonial.rating
                                ? "text-yellow-400 fill-current"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>

                      {/* Author Info */}
                      <div className="text-center">
                        <div className="font-semibold text-foreground">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">
                          {testimonial.location}
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {testimonial.course}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-brand-primary-500 scale-125"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Pause Indicator */}
          {isHovered && (
            <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-xs">
              Durduruldu
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
