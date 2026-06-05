import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreatePortfolioDto } from './dto/create-portfolio.dto';
import { UpdatePortfolioDto } from './dto/update-portfolio.dto';
import { PortfolioService } from './portfolio.service';
import type { PortfolioFiles } from './portfolio.service';

/**
 * Multipart field config shared by create & update:
 *  - `cover`   : single cover image
 *  - `gallery` : up to 20 gallery images
 */
const uploadFields = FileFieldsInterceptor([
  { name: 'cover', maxCount: 1 },
  { name: 'gallery', maxCount: 20 },
]);

@Controller('portfolios')
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) {}

  /** GET /api/portfolios — public list. */
  @Get()
  findAll() {
    return this.portfolioService.findAll();
  }

  /** GET /api/portfolios/:id — public detail. */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.portfolioService.findOne(id);
  }

  /** POST /api/portfolios — protected. Multipart with cover + gallery. */
  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(uploadFields)
  create(
    @Body() dto: CreatePortfolioDto,
    @UploadedFiles() files: PortfolioFiles,
  ) {
    return this.portfolioService.create(dto, files ?? {});
  }

  /** PUT /api/portfolios/:id — protected. Multipart with cover + gallery. */
  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(uploadFields)
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePortfolioDto,
    @UploadedFiles() files: PortfolioFiles,
  ) {
    return this.portfolioService.update(id, dto, files ?? {});
  }

  /** DELETE /api/portfolios/:id — protected. */
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.portfolioService.remove(id);
  }
}
