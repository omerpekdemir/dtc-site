import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const etkinlikler = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/etkinlikler" }),
  schema: z
    .object({
      baslik: z.string().min(3).max(120),
      ozet: z.string().max(200),
      tur: z.enum(["Meetup", "Atölye", "Makale okuma", "Hackathon", "Demo günü"]),
      // Günü belli değilse yalnızca ay yazılır: 2027-01
      ay: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/).optional(),
      // Günü belliyse ikisi de saat dilimiyle yazılır: 2027-01-16T14:00:00+03:00
      baslangic: z.coerce.date().optional(),
      bitis: z.coerce.date().optional(),
      yer: z.string().optional(),
      // Kayıt formunun adresi. Yoksa sayfada kayıt düğmesi çıkmaz.
      kayit: z.url().optional(),
    })
    .refine((e) => (e.baslangic ? e.bitis && e.bitis > e.baslangic : e.ay), {
      message: "Ya ay ya da baslangic ve ondan sonraki bir bitis yazılmalı",
    }),
});

export const collections = { etkinlikler };
