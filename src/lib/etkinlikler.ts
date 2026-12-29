import { getCollection, type CollectionEntry } from "astro:content";

import { yol } from "@/lib/yol";

export type Etkinlik = CollectionEntry<"etkinlikler">;
type Veri = Etkinlik["data"];

// Günü belli olmayan etkinlik ayın başında başlar, ayın sonunda biter sayılır
export const baslar = (e: Veri) => e.baslangic ?? new Date(`${e.ay}-01T00:00:00+03:00`);
export function biter(e: Veri): Date {
  if (e.bitis) return e.bitis;
  const [yil, ay] = e.ay!.split("-").map(Number);
  return new Date(Date.UTC(yil!, ay!, 1, -3));
}

export async function etkinlikleriGetir(): Promise<Etkinlik[]> {
  const hepsi = await getCollection("etkinlikler");
  return hepsi.sort((a, b) => baslar(a.data).getTime() - baslar(b.data).getTime());
}

const bicim = (secenek: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", ...secenek });
  return (tarih: Date) => f.format(tarih);
};
const saat = bicim({ hour: "2-digit", minute: "2-digit" });
const haftaGunu = bicim({ weekday: "long" });
const gunAyHafta = bicim({ day: "numeric", month: "long", weekday: "long" });

// Takvimdeki büyük yazı ve yanındaki iki satır
export function takvimYazisi(e: Veri): { buyuk: string; kucuk: string[] } {
  const tarih = baslar(e);
  const ay = bicim({ month: "long" })(tarih);
  if (!e.baslangic) return { buyuk: ay, kucuk: [bicim({ year: "numeric" })(tarih)] };
  return { buyuk: bicim({ day: "numeric" })(tarih), kucuk: [ay, haftaGunu(tarih)] };
}

export const gunYazisi = (e: Veri) =>
  e.baslangic ? gunAyHafta(e.baslangic) : bicim({ month: "long", year: "numeric" })(baslar(e));

// Saat ve yer; belli olmayan için tahmin yazılmaz
export function saatVeYer(e: Veri): string[] {
  if (!e.baslangic || !e.bitis)
    return e.yer ? [e.yer, "Günü yakında açıklanacak"] : ["Gün ve yer yakında açıklanacak"];
  const ayniGun = gunAyHafta(e.baslangic) === gunAyHafta(e.bitis);
  const saatler = ayniGun
    ? `${saat(e.baslangic)}–${saat(e.bitis)}`
    : `${haftaGunu(e.baslangic)} ${saat(e.baslangic)} – ${haftaGunu(e.bitis)} ${saat(e.bitis)}`;
  return [saatler, e.yer ?? "Yeri yakında açıklanacak"];
}

export const adres = (e: Etkinlik) => yol(`/etkinlikler/${e.id}/`);
