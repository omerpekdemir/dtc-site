// dist içindeki sayfalarda site içi bağlantıların gerçekten bir dosyaya gittiğini denetler
import { existsSync, globSync, readFileSync } from "node:fs";

const temel = (process.env.TEMEL_YOL || "").replace(/\/$/, "");
const kirik = new Set();
for (const dosya of globSync("dist/**/*.html")) {
  for (const [, yol] of readFileSync(dosya, "utf8").matchAll(/(?:href|src)="(\/[^"#?]*|#)"/g)) {
    const hedef = `dist${decodeURI(yol.slice(temel.length))}`;
    if (yol === "#" || !yol.startsWith(`${temel}/`) || !(yol.endsWith("/") ? existsSync(`${hedef}index.html`) : existsSync(hedef)))
      kirik.add(`${dosya}: ${yol}`);
  }
}
if (kirik.size) {
  console.error("Kırık bağlantılar:\n" + [...kirik].join("\n"));
  process.exit(1);
}
console.log("Site içi bağlantılar sağlam.");
