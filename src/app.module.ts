import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { ProfileModule } from './profile/profile.module';
import { PortfolioModule } from './portfolio/portfolio.module';

@Module({
  imports: [
    // 1. โหลดไฟล์ .env เข้ามาใช้งานทั่วทั้งโปรเจกต์
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 2. เชื่อมต่อ MongoDB โดยดึงค่าจาก .env ผ่าน ConfigService
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
      }),
    }),

    // 3. Feature modules
    CloudinaryModule,
    AuthModule,
    ProfileModule,
    PortfolioModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
