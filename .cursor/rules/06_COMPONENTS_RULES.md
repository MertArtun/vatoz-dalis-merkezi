ZORUNLU ORTAK BİLEŞENLER:
- <Header/>: Kısa menü (Ana, Eğitimler, Eğitmenler, İmkanlar, Video, İletişim). Mobilde “sheet” menü.
- <Footer/>: Sol logo+motto, orta menü, sağ iletişim (tel/whatsapp/email) + sosyal ikonlar (YouTube, Instagram).
- <CTAWhatsAppBar/> (mobil sabit alt bar): [Ara] [WhatsApp] [E-posta]
- <BadgeStrip/>: PADI, CMAS, Nitrox vb.
- <Hero/>: Başlık, alt başlık, iki CTA (Kayıt Ol, WhatsApp)

ETKİLEŞİM:
- Tel: `href="tel:+{{PHONE_E164}}"` (görüntülemede boşluklu formatla).
- WhatsApp: `href="https://wa.me/{{WHATSAPP_NUMBER_E164}}?text={{URLENCODED_DEFAULT_MESSAGE}}"`
- E-posta: `href="mailto:{{EMAIL}}?subject={{URLENCODED_SUBJECT}}"`

EĞİTİM KARTI PROPS:
- title, level ("Başlangıç" | "Open Water" | "Advanced" | "Uzmanlık"), agency ("PADI" | "CMAS"), duration, bullets[], hasPrereq, priceHint?, ctaHref
