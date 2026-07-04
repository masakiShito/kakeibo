import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

import path from "path";

const adapter = new PrismaLibSql({
  url: `file:${path.resolve(process.cwd(), "dev.db")}`,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  // デフォルトユーザー
  await prisma.user.upsert({
    where: { id: "user-masaki" },
    update: {},
    create: { id: "user-masaki", name: "Masaki" },
  });
  await prisma.user.upsert({
    where: { id: "user-family" },
    update: {},
    create: { id: "user-family", name: "家族" },
  });

  // デフォルトカテゴリ
  const categories = [
    { id: "cat-food",      name: "食費",     type: "expense", color: "#f97316" },
    { id: "cat-util",      name: "光熱費",   type: "expense", color: "#eab308" },
    { id: "cat-traffic",   name: "交通費",   type: "expense", color: "#3b82f6" },
    { id: "cat-entertain", name: "娯楽",     type: "expense", color: "#a855f7" },
    { id: "cat-medical",   name: "医療費",   type: "expense", color: "#ef4444" },
    { id: "cat-other-exp", name: "その他",   type: "expense", color: "#6b7280" },
    { id: "cat-salary",    name: "給与",     type: "income",  color: "#22c55e" },
    { id: "cat-other-inc", name: "その他収入", type: "income", color: "#10b981" },
  ];

  for (const c of categories) {
    await prisma.category.upsert({
      where: { id: c.id },
      update: {},
      create: c,
    });
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
