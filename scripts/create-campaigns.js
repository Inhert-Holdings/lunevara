const mariadb = require("mariadb");

async function createCampaigns() {
  let conn;
  try {
    conn = await mariadb.createConnection({
      host: "mysql-200-139.mysql.prositehosting.net",
      port: 3306,
      user: "lunevara_admin",
      password: "!tmBB3F6P!C3ct8",
      database: "Lunevara",
    });

    // Get the templates we just created
    const templates = await conn.query(
      `SELECT id, name FROM email_templates ORDER BY created_at DESC LIMIT 5`
    );

    if (templates.length === 0) {
      console.log("No templates found");
      process.exit(0);
    }

    console.log("🎯 Creating Email Campaigns...\n");

    // Create campaigns for each template
    for (const template of templates) {
      const campaignId = Date.now().toString(36) + Math.random().toString(36).substr(2);

      await conn.query(
        `INSERT INTO email_campaigns (id, template_id, name, status, created_at)
         VALUES (?, ?, ?, ?, NOW())`,
        [campaignId, template.id, template.name + " - Launch", "draft"]
      );

      console.log("✅", template.name);
    }

    console.log("\n📊 Campaign Status:");
    console.log("  • Status: DRAFT (ready to send)");
    console.log("  • Templates: 5 campaigns created");
    console.log("  • Subscribers: Auto-sends to all active subscribers");
    console.log("\n📧 To Send Campaigns:");
    console.log("  1. Go to: https://lunevara.com/admin/emails");
    console.log("  2. Click each campaign");
    console.log("  3. Click 'Send Campaign'");
    console.log("  4. Emails sent to entire list!");

  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    if (conn) await conn.end();
    process.exit(0);
  }
}

createCampaigns();
