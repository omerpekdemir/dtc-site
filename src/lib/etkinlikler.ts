import { getCollection, type CollectionEntry } from "astro:content";

import { yol } from "@/lib/yol";

export type Etkinlik = CollectionEntry<"etkinlikler">;
type Veri = Etkinlik["data"];

// Saati belli olmayan etkinlik gün sonunda, günü belli olmayan ay sonunda biter sayılır
export const baslar = (e: Veri) =>
  e.baslangic ?? new Date(`${e.gun ?? `${e.ay}-01`}T00:00:00+03:00`);
export function biter(e: Veri): Date {
  if (e.bitis) return e.bitis;
  if (e.gun) return new Date(`${e.gun}T23:59:59+03:00`);
  const [yil, ay] = e.ay!.split("-").map(Number);
  return new Date(Date.UTC(yil!, ay!, 1, -3));
}
const bitti = (e: Veri) => biter(e).getTime() < Date.now();

export async function etkinlikleriGetir(): Promise<Etkinlik[]> {
  const hepsi = await getCollection("etkinlikler");
  return hepsi.sort((a, b) => baslar(a.data).getTime() - baslar(b.data).getTime());
}
export const yaklasanlar = async () => (await etkinlikleriGetir()).filter((e) => !bitti(e.data));
export const gecmisler = async () =>
  (await etkinlikleriGetir()).filter((e) => bitti(e.data)).reverse();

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
  if (!e.baslangic && !e.gun) return { buyuk: ay, kucuk: [bicim({ year: "numeric" })(tarih)] };
  return { buyuk: bicim({ day: "numeric" })(tarih), kucuk: [ay, haftaGunu(tarih)] };
}

export function gunYazisi(e: Veri): string {
  const tarih = baslar(e);
  if (!e.baslangic && !e.gun) return bicim({ month: "long", year: "numeric" })(tarih);
  if (bitti(e)) return bicim({ day: "numeric", month: "long", year: "numeric" })(tarih);
  return gunAyHafta(tarih);
}

// Saat ve yer; belli olmayan için tahmin yazılmaz
export function saatVeYer(e: Veri): string[] {
  const satirlar: string[] = [];
  if (e.baslangic && e.bitis) {
    const ayniGun = gunAyHafta(e.baslangic) === gunAyHafta(e.bitis);
    satirlar.push(
      ayniGun
        ? `${saat(e.baslangic)}–${saat(e.bitis)}`
        : `${haftaGunu(e.baslangic)} ${saat(e.baslangic)} – ${haftaGunu(e.bitis)} ${saat(e.bitis)}`
    );
  }
  if (e.yer) satirlar.push(e.yer);
  if (bitti(e)) return satirlar;

  const eksik = [
    !e.baslangic && !e.gun && "gün",
    !e.baslangic && e.gun && "saat",
    !e.yer && "yer",
  ].filter((x) => typeof x === "string");
  if (eksik.length) {
    const yazi = eksik.join(" ve ");
    satirlar.push(`${yazi[0]!.toLocaleUpperCase("tr")}${yazi.slice(1)} yakında açıklanacak`);
  }
  return satirlar;
}

export const adres = (e: Etkinlik) => yol(`/etkinlikler/${e.id}/`);
