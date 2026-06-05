/* eslint-disable no-console */
import { NestFactory } from '@nestjs/core';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AppModule } from './app.module';
import { Profile, ProfileDocument } from './profile/schemas/profile.schema';
import {
  Portfolio,
  PortfolioDocument,
} from './portfolio/schemas/portfolio.schema';

/**
 * Idempotent seed: populates the single Profile document and the showcase
 * portfolios for Thun Akmonthip. Run with `npm run seed`.
 */
async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const profileModel = app.get<Model<ProfileDocument>>(
    getModelToken(Profile.name),
  );
  const portfolioModel = app.get<Model<PortfolioDocument>>(
    getModelToken(Portfolio.name),
  );

  // --- Profile -------------------------------------------------------------
  await profileModel.deleteMany({});
  await profileModel.create({
    fullName: { th: 'ทูน กมลทิพย์', en: 'Thun Akmonthip' },
    jobTitle: {
      th: 'นักพัฒนาเว็บ (Full-Stack)',
      en: 'Full-Stack Web Developer',
    },
    bio: {
      th: 'นักศึกษาวิทยาการคอมพิวเตอร์ผู้หลงใหลในการสร้างเว็บแอปพลิเคชันที่ใช้งานง่ายและทันสมัย ตั้งแต่งานฝั่งหน้าบ้านจนถึงหลังบ้าน',
      en: 'A Computer Science student passionate about building clean, modern and user-friendly web applications across the full stack.',
    },
    avatarImage: '',
    skills: [
      {
        category: { th: 'ฟรอนต์เอนด์', en: 'Frontend' },
        skills: ['HTML', 'ReactJS', 'Angular', 'Tailwind CSS', 'Responsive Design'],
      },
      {
        category: { th: 'แบ็คเอนด์', en: 'Backend' },
        skills: ['NestJS', 'Node.js', 'Express.js', 'PHP'],
      },
      {
        category: { th: 'ฐานข้อมูล', en: 'Database' },
        skills: ['MongoDB', 'MySQL'],
      },
    ],
    softSkills: ['Teamwork', 'Problem Solving', 'Communication', 'Self-Learning'],
    education: [
      {
        institution: {
          th: 'มหาวิทยาลัยราชภัฏเชียงราย',
          en: 'Chiang Rai Rajabhat University',
        },
        degree: {
          th: 'วิทยาศาสตรบัณฑิต',
          en: 'Bachelor of Science',
        },
        field: {
          th: 'วิทยาการคอมพิวเตอร์ คณะเทคโนโลยีดิจิทัล',
          en: 'Computer Science, Faculty of Digital Technology',
        },
        startYear: '2022',
        endYear: '2026',
      },
    ],
    contact: {
      email: '651463020@crru.ac.th',
      phone: '0951160841',
      location: 'Chiang Rai, Thailand',
      github: '',
      linkedin: '',
      facebook: '',
    },
  });
  console.log('✔ Profile seeded');

  // --- Portfolios ----------------------------------------------------------
  await portfolioModel.deleteMany({});
  await portfolioModel.insertMany([
    {
      year: '2024',
      order: 1,
      title: {
        th: 'ระบบติดตามสุขภาพและการออกกำลังกาย',
        en: 'Health and Exercise Tracking System',
      },
      description: {
        th: 'เว็บแอปสำหรับบันทึกและติดตามข้อมูลสุขภาพและการออกกำลังกายของผู้ใช้',
        en: 'A web application to record and track users’ health and exercise data.',
      },
      techStacks: ['ReactJS', 'Tailwind CSS', 'PHP', 'MySQL'],
      coverImage: '',
      galleryImages: [],
    },
    {
      year: '2025',
      order: 2,
      title: {
        th: 'ระบบ AI นับต้นไม้จากภาพถ่ายทางอากาศ',
        en: 'Tree Counting from Aerial Photos AI System',
      },
      description: {
        th: 'ระบบปัญญาประดิษฐ์ที่ใช้ Computer Vision นับจำนวนต้นไม้จากภาพถ่ายทางอากาศ',
        en: 'An AI system using computer vision to count trees from aerial photographs.',
      },
      techStacks: [
        'ReactJS',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
        'AI Computer Vision',
      ],
      coverImage: '',
      galleryImages: [],
    },
    {
      year: '2025',
      order: 3,
      title: {
        th: 'แอปคัดกรองบทความ สสส. และเว็บ E-Learning nurseCMU',
        en: 'ThaiHealth Article Screening App & nurseCMU E-Learning',
      },
      description: {
        th: 'แอปคัดกรองบทความสำหรับสำนักงานกองทุนสนับสนุนการสร้างเสริมสุขภาพ (สสส.) และเว็บแอป E-Learning ของ nurseCMU',
        en: 'An article screening app for the Thai Health Promotion Foundation (ThaiHealth) and the nurseCMU e-learning web application.',
      },
      techStacks: ['ReactJS', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
      coverImage: '',
      galleryImages: [],
    },
    {
      year: '2026',
      order: 4,
      title: {
        th: 'เว็บไซต์จองที่พัก Runblook',
        en: 'Runblook Accommodation Booking Website',
      },
      description: {
        th: 'เว็บไซต์สำหรับจองที่พักออนไลน์ พัฒนาด้วย Angular และ Tailwind CSS',
        en: 'An online accommodation booking website built with Angular and Tailwind CSS.',
      },
      techStacks: ['Angular', 'Tailwind CSS', 'TypeScript'],
      coverImage: '',
      galleryImages: [],
    },
  ]);
  console.log('✔ Portfolios seeded');

  await app.close();
  console.log('🌱 Seeding complete');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
