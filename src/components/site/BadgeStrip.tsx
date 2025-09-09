import { Badge } from "@/components/ui/badge";
import { MaskIcon, TankIcon, FinsIcon, RegulatorIcon, WeightBeltIcon, CompassIcon } from "@/components/ui/diving-icons";

const badges = [
  { name: "CMAS ⭐", icon: MaskIcon, description: "Bir Yıldız Dalıcı - Maske & Şnorkel Eğitimi" },
  { name: "CMAS ⭐⭐", icon: TankIcon, description: "İki Yıldız Dalıcı - Tüp Dalışı Eğitimi" },
  { name: "CMAS ⭐⭐⭐", icon: RegulatorIcon, description: "Üç Yıldız Dalıcı - İleri Teknik Eğitim" },
  { name: "Donanımlı Dalış", icon: CompassIcon, description: "Profesyonel Dalış & Navigasyon" },
  { name: "Ekipman", icon: WeightBeltIcon, description: "Profesyonel Dalış Ekipmanları" },
  { name: "Güvenlik", icon: FinsIcon, description: "Güvenli Dalış Teknikleri" },
];

export default function BadgeStrip() {
  return (
    <div className="py-8">
      <div className="container">
        <p className="text-sm text-gray-600 text-center mb-4">Sertifikalarımız ve Uzmanlık Alanlarımız</p>
        <div className="flex flex-wrap justify-center gap-3">
          {badges.map(badge => {
            const Icon = badge.icon;
            return (
              <div key={badge.name} className="group relative">
                <Badge variant="secondary" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-brand-secondary/20 transition-colors">
                  <Icon className="h-4 w-4" />
                  {badge.name}
                </Badge>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                  {badge.description}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
