import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const etkinlikler = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/etkinlikler" }),
  schema: ({ image }) => z
    .object({
      baslik: z.string().min(3).max(120),
      ozet: z.string().max(200),
      tur: z.enum(["Meetup", "Atölye", "Makale okuma", "Hackathon", "Demo günü"]),
      // Günü belli değilse yalnızca ay yazılır: 2027-01
      ay: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/).optional(),
      // Günü belli, saati belli değilse: 2027-01-16
      gun: z
        .date()
        .transform((d) => d.toISOString().slice(0, 10))
        .optional(),
      // Saati de belliyse ikisi birden saat dilimiyle yazılır: 2027-01-16T14:00:00+03:00
      baslangic: z.coerce.date().optional(),
      bitis: z.coerce.date().optional(),
      yer: z.string().optional(),
      // Kayıt formunun adresi. Yoksa sayfada kayıt düğmesi çıkmaz.
      kayit: z.url().optional(),
      // Etkinlikten sonra: fotoğrafa tıklayan Instagram'daki gönderiye gider
      gonderiler: z
        .array(z.object({ adres: z.url(), foto: image(), aciklama: z.string() }))
        .default([]),
    })
    .refine((e) => (e.baslangic ? e.bitis && e.bitis > e.baslangic : e.gun || e.ay), {
      message: "ay, gun ya da baslangic ile ondan sonraki bir bitis yazılmalı",
    }),
});

export const collections = { etkinlikler };
