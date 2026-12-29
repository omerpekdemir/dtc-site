// GitHub Pages'te site /dtc-site/ altında durur; site içi her bağlantı bu ön eki almalı
const temel = import.meta.env.BASE_URL.replace(/\/$/, "");

export const yol = (hedef: string) => temel + hedef;
