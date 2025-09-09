"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MapPin, Waves, Gauge, Thermometer, Eye, Fish, Camera, X } from "lucide-react";

interface DiveSpot {
  id: number;
  name: string;
  location: string;
  depth: {
    min: number;
    max: number;
  };
  current: "Yok" | "Hafif" | "Orta" | "Güçlü";
  temperature: {
    summer: number;
    winter: number;
  };
  visibility: string;
  difficulty: "Başlangıç" | "Orta" | "İleri" | "Uzman";
  highlights: string[];
  description: string;
  image: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

const diveSpots: DiveSpot[] = [
  {
    id: 1,
    name: "Büyükada Dalış Noktası",
    location: "Adalar, İstanbul",
    depth: { min: 5, max: 25 },
    current: "Hafif",
    temperature: { summer: 24, winter: 12 },
    visibility: "8-15m",
    difficulty: "Başlangıç",
    highlights: ["Kolay giriş", "Deniz çayırları", "Çeşitli balık türleri"],
    description: "Başlangıç seviyesi dalıcılar için ideal. Güvenli giriş ve zengin deniz yaşamı.",
    image: "/dive-spots/buyukada.jpg",
    coordinates: { lat: 40.8566, lng: 29.1161 }
  },
  {
    id: 2,
    name: "Kızkulesi Rıhtımı",
    location: "Üsküdar, İstanbul",
    depth: { min: 3, max: 18 },
    current: "Orta",
    temperature: { summer: 22, winter: 10 },
    visibility: "5-12m",
    difficulty: "Orta",
    highlights: ["Tarihi yapılar", "Batık objeler", "Gece dalışı uygun"],
    description: "Tarihi atmosferde dalış deneyimi. Gece dalışları için popüler nokta.",
    image: "/dive-spots/kizkulesi.jpg",
    coordinates: { lat: 41.0214, lng: 29.0044 }
  },
  {
    id: 3,
    name: "Şile Kayalıkları",
    location: "Şile, İstanbul",
    depth: { min: 8, max: 35 },
    current: "Güçlü",
    temperature: { summer: 20, winter: 8 },
    visibility: "10-20m",
    difficulty: "İleri",
    highlights: ["Derin dalış", "Kayalık oluşumlar", "Deniz yılanları"],
    description: "İleri seviye dalıcılar için zorlu ama ödüllendirici deneyim.",
    image: "/dive-spots/sile.jpg",
    coordinates: { lat: 41.1744, lng: 29.6097 }
  },
  {
    id: 4,
    name: "Boğaz Köprüsü Ayakları",
    location: "Beşiktaş, İstanbul",
    depth: { min: 10, max: 45 },
    current: "Güçlü",
    temperature: { summer: 18, winter: 6 },
    visibility: "6-15m",
    difficulty: "Uzman",
    highlights: ["Mühendislik harikası", "Güçlü akıntı", "Teknik dalış"],
    description: "Sadece uzman dalıcılar için. Teknik dalış becerileri gerektirir.",
    image: "/dive-spots/bogaz.jpg",
    coordinates: { lat: 41.0474, lng: 29.0165 }
  }
];

export function DiveSpotsGrid() {
  const [selectedSpot, setSelectedSpot] = useState<DiveSpot | null>(null);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Başlangıç": return "bg-green-100 text-green-800";
      case "Orta": return "bg-blue-100 text-blue-800";
      case "İleri": return "bg-orange-100 text-orange-800";
      case "Uzman": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getCurrentColor = (current: string) => {
    switch (current) {
      case "Yok": return "bg-gray-100 text-gray-800";
      case "Hafif": return "bg-green-100 text-green-800";
      case "Orta": return "bg-yellow-100 text-yellow-800";
      case "Güçlü": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            Dalış Noktalarımız
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            İstanbul'un en güzel dalış noktalarında eğitim ve dalış deneyimi
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {diveSpots.map((spot) => (
            <Dialog key={spot.id}>
              <DialogTrigger asChild>
                <Card className="cursor-pointer card-enhanced group">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-primary-500 to-brand-secondary-400 opacity-80" />
                    <div className="absolute inset-0 bg-black/20" />
                    
                    {/* Pin Icon */}
                    <div className="absolute top-4 left-4 z-10">
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <MapPin className="h-4 w-4 text-brand-primary-600" />
                      </div>
                    </div>

                    {/* Difficulty Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className={getDifficultyColor(spot.difficulty)}>
                        {spot.difficulty}
                      </Badge>
                    </div>

                    {/* Quick Stats */}
                    <div className="absolute bottom-4 left-4 right-4 z-10">
                      <div className="grid grid-cols-3 gap-2 text-white text-xs">
                        <div className="bg-black/50 rounded px-2 py-1 text-center">
                          <Gauge className="h-3 w-3 mx-auto mb-1" />
                          {spot.depth.max}m
                        </div>
                        <div className="bg-black/50 rounded px-2 py-1 text-center">
                          <Waves className="h-3 w-3 mx-auto mb-1" />
                          {spot.current}
                        </div>
                        <div className="bg-black/50 rounded px-2 py-1 text-center">
                          <Eye className="h-3 w-3 mx-auto mb-1" />
                          {spot.visibility}
                        </div>
                      </div>
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-brand-primary-600 transition-colors">
                      {spot.name}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {spot.location}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {spot.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {spot.highlights.slice(0, 2).map((highlight, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                      {spot.highlights.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{spot.highlights.length - 2} daha
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>

              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl">{spot.name}</DialogTitle>
                  <DialogDescription className="flex items-center gap-1 text-base">
                    <MapPin className="h-4 w-4" />
                    {spot.location}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Hero Image */}
                  <div className="relative h-64 bg-gradient-to-br from-brand-primary-500 to-brand-secondary-400 rounded-lg overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-white">
                      <Camera className="h-12 w-12 opacity-50" />
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {spot.description}
                  </p>

                  {/* Detailed Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Gauge className="h-4 w-4 text-brand-secondary-600" />
                        <span className="text-sm font-medium">Derinlik:</span>
                        <span className="text-sm">{spot.depth.min}-{spot.depth.max}m</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Waves className="h-4 w-4 text-brand-secondary-600" />
                        <span className="text-sm font-medium">Akıntı:</span>
                        <Badge className={`text-xs ${getCurrentColor(spot.current)}`}>
                          {spot.current}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-2">
                        <Eye className="h-4 w-4 text-brand-secondary-600" />
                        <span className="text-sm font-medium">Görüş:</span>
                        <span className="text-sm">{spot.visibility}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Thermometer className="h-4 w-4 text-brand-secondary-600" />
                        <span className="text-sm font-medium">Sıcaklık:</span>
                        <span className="text-sm">{spot.temperature.winter}-{spot.temperature.summer}°C</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Fish className="h-4 w-4 text-brand-secondary-600" />
                        <span className="text-sm font-medium">Seviye:</span>
                        <Badge className={`text-xs ${getDifficultyColor(spot.difficulty)}`}>
                          {spot.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h4 className="font-medium mb-3">Öne Çıkan Özellikler:</h4>
                    <div className="flex flex-wrap gap-2">
                      {spot.highlights.map((highlight, index) => (
                        <Badge key={index} variant="secondary">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-4 border-t">
                    <Button className="w-full">
                      Bu Noktada Dalış Planla
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
