import type { APIRoute } from "astro";

import { etkinlikleriGetir, type Etkinlik } from "@/lib/etkinlikler";

export async function getStaticPaths() {
  const liste = await etkinlikleriGetir();
  return liste.filter((e) => e.data.baslangic).map((etkinlik) => ({ params: { id: etkinlik.id }, props: { etkinlik } }));
}

const zaman = (t: Date) => t.toISOString().replace(/[-:]|\.\d{3}/g, "");
const metin = (s: string) => s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");

// RFC 5545: satır en fazla 75 bayt, devamı boşlukla başlar
function katla(satir: string): string {
  let sonuc = "";
  let bayt = 0;
  for (const harf of satir) {
    const boy = Buffer.byteLength(harf);
    if (bayt + boy > 74) {
      sonuc += "\r\n ";
      bayt = 1;
    }
    sonuc += harf;
    bayt += boy;
  }
  return sonuc;
}

export const GET: APIRoute<{ etkinlik: Etkinlik }> = ({ props: { etkinlik } }) => {
  const { baslik, ozet, baslangic, bitis, yer } = etkinlik.data;
  const satirlar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Developer Tech Community//Site//TR",
    "BEGIN:VEVENT",
    `UID:${etkinlik.id}-${zaman(baslangic!)}@dtc-site`,
    `DTSTAMP:${zaman(new Date())}`,
    `DTSTART:${zaman(baslangic!)}`,
    `DTEND:${zaman(bitis!)}`,
    `SUMMARY:${metin(baslik)}`,
    `DESCRIPTION:${metin(ozet)}`,
    ...(yer ? [`LOCATION:${metin(yer)}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return new Response(satirlar.map(katla).join("\r\n") + "\r\n", {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
};
