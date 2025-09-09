"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FishIcon, CoralIcon, TurtleIcon, OctopusIcon, SeaweedIcon } from "@/components/ui/diving-icons";
import { Button } from "@/components/ui/button";
import { Eye, MapPin } from "lucide-react";

interface MarineSpecies {
  id: number;
  name: string;
  scientificName: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  habitat: string;
  depth: string;
  season: string;
  rarity: "Yaygın" | "Orta" | "Nadir" | "Çok Nadir";
  description: string;
  spottingTips: string;
  color: string;
}

const marineLife: MarineSpecies[] = [
  {
    id: 1,
    name: "Levrek",
    scientificName: "Dicentrarchus labrax",
    icon: FishIcon,
    habitat: "Kayalık alanlar",
    depth: "5-25m",
    season: "Tüm yıl",
    rarity: "Yaygın",
    description: "Marmara Denizi'nin en yaygın avcı balıklarından biri. Gümüş renkli ve çok çevik.",
    spottingTips: "Kayaların arasında ve çıkıntıların yakınında arayın",
    color: "from-gray-400 to-gray-600"
  },
  {
    id: 2,
    name: "Deniz Kestanesi",
    scientificName: "Paracentrotus lividus",
    icon: CoralIcon,
    habitat: "Kayalık zeminde",
    depth: "0-20m",
    season: "Tüm yıl",
    rarity: "Yaygın",
    description: "Mor renkli dikenli deniz canlısı. Kayalık alanların vazgeçilmez sakinleri.",
    spottingTips: "Kayaların çatlak ve çukur yerlerinde koloniler halinde",
    color: "from-purple-400 to-purple-600"
  },
  {
    id: 3,
    name: "Mercan",
    scientificName: "Cladocora caespitosa",
    icon: CoralIcon,
    habitat: "Sert zeminler",
    depth: "3-40m",
    season: "Tüm yıl",
    rarity: "Orta",
    description: "Akdeniz'in tek sert mercanı. Küçük koloniler şeklinde yaşar.",
    spottingTips: "Gün ışığında daha aktif, polipleri açık iken gözlemleyin",
    color: "from-orange-400 to-orange-600"
  },
  {
    id: 4,
    name: "Ahtapot",
    scientificName: "Octopus vulgaris",
    icon: OctopusIcon,
    habitat: "Mağaralar ve çatlaklar",
    depth: "1-100m",
    season: "Tüm yıl",
    rarity: "Orta",
    description: "Zeki ve ürkek deniz canlısı. Kamuflaj konusunda usta.",
    spottingTips: "Mağara girişlerinde ve kayalar arasında saklanır",
    color: "from-red-400 to-red-600"
  },
  {
    id: 5,
    name: "Posidonia",
    scientificName: "Posidonia oceanica",
    icon: SeaweedIcon,
    habitat: "Kumlu zeminler",
    depth: "0-40m",
    season: "Tüm yıl",
    rarity: "Yaygın",
    description: "Akdeniz'in akciğeri olarak bilinen deniz çayırı. Çok önemli ekosistem.",
    spottingTips: "Geniş çayır alanları oluşturur, birçok balığın yuvasıdır",
    color: "from-green-400 to-green-600"
  },
  {
    id: 6,
    name: "Caretta Caretta",
    scientificName: "Caretta caretta",
    icon: TurtleIcon,
    habitat: "Açık deniz",
    depth: "0-50m",
    season: "Yaz ayları",
    rarity: "Nadir",
    description: "Iri kafa deniz kaplumbağası. Korunması gereken tür.",
    spottingTips: "Şanslı dalışlarda görülebilir, sakin yaklaşım gerekli",
    color: "from-emerald-400 to-emerald-600"
  }
];

export function MarineLifeShowcase() {
  const [selectedSpecies, setSelectedSpecies] = useState<MarineSpecies | null>(null);
  const [floatingElements, setFloatingElements] = useState<number[]>([]);

  useEffect(() => {
    // Create floating marine life elements
    const elements = Array.from({ length: 8 }, (_, i) => i);
    setFloatingElements(elements);
  }, []);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Yaygın": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Orta": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "Nadir": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "Çok Nadir": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  return (
    <section className="relative py-16 bg-gradient-to-b from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 overflow-hidden">
      {/* Floating Marine Life Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingElements.map((i) => {
          const SpeciesIcon = marineLife[i % marineLife.length].icon;
          return (
            <div
              key={i}
              className={`absolute opacity-10 text-blue-300 animate-float-up-${(i % 3) + 1}`}
              style={{
                left: `${(i * 12) % 100}%`,
                animationDelay: `${i * 2}s`,
                animationDuration: `${15 + (i % 5) * 3}s`
              }}
            >
              <SpeciesIcon size={24 + (i % 3) * 8} />
            </div>
          );
        })}
      </div>

      <div className="container relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            Deniz Yaşamını Keşfedin
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dalışlarınızda karşılaşabileceğiniz büyüleyici deniz canlıları ve habitatları
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {marineLife.map((species) => {
            const SpeciesIcon = species.icon;
            return (
              <Card 
                key={species.id} 
                className="group cursor-pointer card-enhanced hover:scale-105 transition-all duration-300"
                onClick={() => setSelectedSpecies(species)}
              >
                <CardContent className="p-6">
                  {/* Icon and Basic Info */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-full bg-gradient-to-br ${species.color} text-white`}>
                      <SpeciesIcon size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg group-hover:text-brand-primary-600 transition-colors">
                        {species.name}
                      </h3>
                      <p className="text-sm text-muted-foreground italic">
                        {species.scientificName}
                      </p>
                      <Badge 
                        className={`mt-2 text-xs ${getRarityColor(species.rarity)}`}
                      >
                        {species.rarity}
                      </Badge>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-3 w-3 text-brand-secondary-600" />
                      <span className="text-muted-foreground">{species.habitat}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Eye className="h-3 w-3 text-brand-secondary-600" />
                      <span className="text-muted-foreground">{species.depth}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {species.description}
                  </p>

                  {/* Action */}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full group-hover:bg-brand-primary-50 group-hover:border-brand-primary-300"
                  >
                    Detayları Gör
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-4">
              Bu Canlıları Görmek İster misiniz?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Profesyonel eğitmenlerimiz eşliğinde İstanbul'un en zengin dalış noktalarında 
              bu muhteşem deniz canlılarını gözlemleme şansını yakalayın.
            </p>
            <Button size="lg" className="btn-enhanced">
              Dalış Turuna Katıl
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
