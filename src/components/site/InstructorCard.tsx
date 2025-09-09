"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  MessageCircle, 
  Award, 
  MapPin, 
  Clock, 
  Star,
  GraduationCap,
  Languages
} from "lucide-react"
import Link from "next/link"

interface InstructorCardProps {
  instructor: {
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
  }
  slug: string
}

export function InstructorCard({ instructor, slug }: InstructorCardProps) {
  const isHeadInstructor = instructor.role === "head_instructor"
  
  const whatsappMessage = `Merhaba ${instructor.name}, dalış eğitimi hakkında bilgi almak istiyorum.`
  const whatsappUrl = `https://wa.me/905322615656?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <Card className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
      instructor.featured ? 'ring-2 ring-brand-accent-400 scale-105' : ''
    }`}>
      {/* Head Instructor Badge */}
      {isHeadInstructor && (
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-brand-accent-500 to-brand-accent-600 text-white text-center py-2 text-sm font-medium z-10">
          <Star className="inline w-4 h-4 mr-1" />
          BAŞ EĞİTMEN
        </div>
      )}
      
      {/* Featured Badge */}
      {instructor.featured && !isHeadInstructor && (
        <div className="absolute top-4 right-4 z-10">
          <Badge variant="accent" className="shadow-lg">
            Öne Çıkan
          </Badge>
        </div>
      )}

      <CardHeader className={`${isHeadInstructor ? 'pt-16' : 'pt-6'}`}>
        {/* Profile Image */}
        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-brand-primary-400 to-brand-primary-600 flex items-center justify-center">
          {instructor.image ? (
            <img 
              src={instructor.image} 
              alt={instructor.name}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <GraduationCap className="w-12 h-12 text-white" />
          )}
        </div>

        {/* Name and Title */}
        <div className="text-center">
          <h3 className="text-xl font-bold text-foreground mb-1">
            {instructor.name}
          </h3>
          <p className="text-brand-primary-600 font-medium mb-2">
            {instructor.title}
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {instructor.bio}
          </p>
        </div>

        {/* Experience and Languages */}
        <div className="flex justify-center gap-4 mt-4">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{instructor.experience}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Languages className="h-3 w-3" />
            <span>{instructor.languages.join(", ")}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Certifications */}
        <div>
          <h4 className="font-medium mb-2 flex items-center gap-2">
            <Award className="h-4 w-4 text-brand-secondary-600" />
            Sertifikalar
          </h4>
          <div className="flex flex-wrap gap-2">
            {instructor.certifications.slice(0, 2).map((cert, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {cert}
              </Badge>
            ))}
            {instructor.certifications.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{instructor.certifications.length - 2} daha
              </Badge>
            )}
          </div>
        </div>

        {/* Specialties */}
        <div>
          <h4 className="font-medium mb-2 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand-secondary-600" />
            Uzmanlık Alanları
          </h4>
          <div className="flex flex-wrap gap-2">
            {instructor.specialties.slice(0, 3).map((specialty, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {specialty}
              </Badge>
            ))}
            {instructor.specialties.length > 3 && (
              <Badge variant="outline" className="text-xs opacity-60">
                +{instructor.specialties.length - 3} daha
              </Badge>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 pt-0">
        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 w-full">
          <Button asChild variant="default" size="sm" className="btn-enhanced">
            <Link href={`/egitmenler/${slug}`}>
              <GraduationCap className="mr-2 h-4 w-4" />
              Detaylar
            </Link>
          </Button>
          <Button asChild variant="secondary" size="sm" className="btn-enhanced">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4 text-green-500" />
              WhatsApp
            </a>
          </Button>
        </div>

        {/* Contact Info */}
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <span>•</span>
          <span>Hemen iletişime geç</span>
          <span>•</span>
        </div>
      </CardFooter>
    </Card>
  )
}
