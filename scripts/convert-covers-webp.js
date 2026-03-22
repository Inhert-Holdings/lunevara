/**
 * Convert product cover PNGs → WebP and update DB previewImage paths
 */
const path = require("path");
const fs = require("fs");
const sharp = require(path.join(__dirname, "../node_modules/sharp"));
const mysql = require(path.join(__dirname, "../node_modules/mysql2/promise"));

const uploadsDir = path.join(__dirname, "../uploads/products");

async function main() {
  const conn = await mysql.createConnection({
    host: "mysql-200-139.mysql.prositehosting.net",
    port: 3306,
    user: "lunevara_admin",
    password: process.env.DB_PASSWORD || "!tmBB3F6P!C3ct8",
    database: "Lunevara",
  });

  const files = fs.readdirSync(uploadsDir).filter((f) => f.endsWith(".png"));
  console.log(`Found ${files.length} PNG covers to convert`);

  for (const pngFile of files) {
    const pngPath = path.join(uploadsDir, pngFile);
    const webpFile = pngFile.replace(".png", ".webp");
    const webpPath = path.join(uploadsDir, webpFile);

    // Convert to WebP at 85% quality, resize to max 800px wide (display max ~634px)
    await sharp(pngPath)
      .resize(800, null, { withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(webpPath);

    const stats = fs.statSync(pngPath);
    const statsWebp = fs.statSync(webpPath);
    const saving = Math.round((1 - statsWebp.size / stats.size) * 100);
    console.log(
      `✓ ${pngFile} → ${webpFile} (${Math.round(stats.size / 1024)}KB → ${Math.round(statsWebp.size / 1024)}KB, -${saving}%)`
    );

    // Update DB: replace /uploads/products/xxx.png → /uploads/products/xxx.webp
    const oldUrl = `/uploads/products/${pngFile}`;
    const newUrl = `/uploads/products/${webpFile}`;
    const [result] = await conn.execute(
      "UPDATE products SET preview_image = ? WHERE preview_image = ?",
      [newUrl, oldUrl]
    );
    if (result.affectedRows > 0) {
      console.log(`  DB updated: ${oldUrl} → ${newUrl}`);
    }
  }

  await conn.end();
  console.log("\nDone! Restart dev server or redeploy for changes to take effect.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
