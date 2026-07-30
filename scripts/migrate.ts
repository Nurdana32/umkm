import { PrismaClient as SQLiteClient } from "../generated/sqlite";
import { PrismaClient as PostgreSQLClient } from "@prisma/client";

const sqlite = new SQLiteClient();
const postgres = new PostgreSQLClient();

function convertDate(value: any) {
  if (!value) return undefined;

  // SQLite menyimpan timestamp milliseconds
  if (typeof value === "number") {
    return new Date(value);
  }

  return new Date(value);
}

async function main() {
  console.log("🚀 Mulai migrasi...");

  // =====================
  // USER
  // =====================
  const users = await sqlite.user.findMany();

  console.log(`User: ${users.length}`);

  for (const user of users) {
    await postgres.user.upsert({
      where: {
        id: user.id,
      },
      update: {},
      create: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        createdAt: convertDate(user.createdAt),
      },
    });
  }

  // =====================
  // UMKM
  // =====================
  const umkms = await sqlite.umkm.findMany();

  console.log(`UMKM: ${umkms.length}`);

  for (const umkm of umkms) {
    await postgres.umkm.upsert({
      where: {
        id: umkm.id,
      },
      update: {},
      create: {
        id: umkm.id,
        ownerId: umkm.ownerId,
        name: umkm.name,
        category: umkm.category,
        description: umkm.description,
        story: umkm.story,
        logo: umkm.logo,
        village: umkm.village,
        district: umkm.district,
        regency: umkm.regency,
        digitization: umkm.digitization,
        joinedAt: convertDate(umkm.joinedAt),
      },
    });
  }

  // =====================
  // MODULE
  // =====================
  const modules = await sqlite.module.findMany();

  console.log(`Module: ${modules.length}`);

  for (const item of modules) {
    await postgres.module.upsert({
      where: {
        id: item.id,
      },
      update: {},
      create: {
        id: item.id,
        order: item.order,
        title: item.title,
        subtitle: item.subtitle,
        description: item.description,
        icon: item.icon,
        duration: item.duration,
        level: item.level,
        createdAt: convertDate(item.createdAt),
      },
    });
  }

  // =====================
  // LESSON
  // =====================
  const lessons = await sqlite.lesson.findMany();

  console.log(`Lesson: ${lessons.length}`);

  for (const item of lessons) {
    await postgres.lesson.upsert({
      where: {
        id: item.id,
      },
      update: {},
      create: {
        id: item.id,
        moduleId: item.moduleId,
        order: item.order,
        title: item.title,
        type: item.type,
        content: item.content,
        duration: item.duration,
      },
    });
  }

  // =====================
  // PROGRESS
  // =====================
  const progresses = await sqlite.progress.findMany();

  console.log(`Progress: ${progresses.length}`);

  for (const item of progresses) {
    await postgres.progress.upsert({
      where: {
        id: item.id,
      },
      update: {},
      create: {
        id: item.id,
        umkmId: item.umkmId,
        lessonId: item.lessonId,
        completed: item.completed,
        completedAt: convertDate(item.completedAt),
        createdAt: convertDate(item.createdAt),
      },
    });
  }

  // =====================
  // PROMPT
  // =====================
  const prompts = await sqlite.prompt.findMany();

  console.log(`Prompt: ${prompts.length}`);

  for (const item of prompts) {
    await postgres.prompt.upsert({
      where: {
        id: item.id,
      },
      update: {},
      create: {
        id: item.id,
        title: item.title,
        category: item.category,
        purpose: item.purpose,
        body: item.body,
        tips: item.tips,
        difficulty: item.difficulty,
        createdAt: convertDate(item.createdAt),
      },
    });
  }

  // =====================
  // FAVORITE PROMPT
  // =====================
  const favorites = await sqlite.favoritePrompt.findMany();

  for (const item of favorites) {
    await postgres.favoritePrompt.upsert({
      where: {
        id: item.id,
      },
      update: {},
      create: {
        id: item.id,
        userId: item.userId,
        promptId: item.promptId,
        createdAt: convertDate(item.createdAt),
      },
    });
  }

  // =====================
  // TEMPLATE
  // =====================
  const templates = await sqlite.template.findMany();

  for (const item of templates) {
    await postgres.template.upsert({
      where: {
        id: item.id,
      },
      update: {},
      create: {
        id: item.id,
        title: item.title,
        description: item.description,
        category: item.category,
        icon: item.icon,
        fields: item.fields,
        preview: item.preview,
        usageCount: item.usageCount,
        createdAt: convertDate(item.createdAt),
      },
    });
  }

  // =====================
  // CHALLENGE
  // =====================
  const challenges = await sqlite.challenge.findMany();

  for (const item of challenges) {
    await postgres.challenge.upsert({
      where: {
        id: item.id,
      },
      update: {},
      create: {
        id: item.id,
        week: item.week,
        title: item.title,
        description: item.description,
        instructions: item.instructions,
        moduleId: item.moduleId,
        deadline: item.deadline,
        createdAt: convertDate(item.createdAt),
      },
    });
  }

  // =====================
  // SUBMISSION
  // =====================
  const submissions = await sqlite.challengeSubmission.findMany();

  for (const item of submissions) {
    await postgres.challengeSubmission.upsert({
      where: {
        id: item.id,
      },
      update: {},
      create: {
        id: item.id,
        challengeId: item.challengeId,
        umkmId: item.umkmId,
        status: item.status,
        content: item.content,
        feedback: item.feedback,
        mentorId: item.mentorId,
        updatedAt: convertDate(item.updatedAt),
        createdAt: convertDate(item.createdAt),
      },
    });
  }

  // =====================
  // SHOWCASE
  // =====================
  const showcases = await sqlite.showcase.findMany();

  for (const item of showcases) {
    await postgres.showcase.upsert({
      where: {
        id: item.id,
      },
      update: {},
      create: {
        id: item.id,
        umkmId: item.umkmId,
        headline: item.headline,
        beforeStory: item.beforeStory,
        afterStory: item.afterStory,
        achievements: item.achievements,
        image: item.image,
        publishedAt: convertDate(item.publishedAt),
      },
    });
  }

  // =====================
  // NOTIFICATION
  // =====================
  const notifications = await sqlite.notification.findMany();

  console.log(`Notification: ${notifications.length}`);

  for (const item of notifications) {
    await postgres.notification.upsert({
      where: {
        id: item.id,
      },
      update: {},
      create: {
        id: item.id,
        userId: item.userId,
        title: item.title,
        message: item.message,
        type: item.type,
        read: item.read,
        createdAt: convertDate(item.createdAt),
      },
    });
  }

  console.log("✅ Migrasi selesai!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await sqlite.$disconnect();
    await postgres.$disconnect();
  });
