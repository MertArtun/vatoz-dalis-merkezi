# Vatoz Dalış Merkezi — Starter

**Tech:** Next.js 14 (App Router), TypeScript, TailwindCSS, Framer Motion, lucide-react

## Hızlı Başlangıç
```bash
pnpm i   # veya npm i / yarn
pnpm dev # http://localhost:3000
```
> Değerleri `src/config/site.ts` içinden doldur: şehir, telefon, WhatsApp, e-posta, YouTube.

## Klasörler
- `Rules/` → Context engineering kuralları (Cursor'da system context olarak kullan).
- `src/app/(site)` → Sayfalar.
- `src/components/site` → Ortak bileşenler.
- `src/content` → Placeholder içerikler.
- `src/styles/globals.css` → Tailwind stilleri.

## Yapılacaklar
- shadcn/ui eklemek istersen: `npx shadcn@latest init` ve bileşenleri `src/components/ui` altına kur.
- YouTube ve harita embedleri için `Rules/11_INTEGRATIONS.md` yönergelerine uy.
