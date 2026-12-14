import { Controller, Get, Param, Post, Res, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { memoryStorage } from 'multer';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { MAX_IMAGE_BYTES } from '../common/constants';
import { UploadsService } from './uploads.service';

export const imageUrl = (publicUrl: string, fileId: string) => `${publicUrl.replace(/\/$/, '')}/api/images/${fileId}`;

@Controller()
export class UploadsController {
  constructor(
    private readonly uploads: UploadsService,
    private readonly config: ConfigService,
  ) {}

  // Admin: upload one image (form field "file"). Returns its id and public URL.
  @Post('admin/uploads')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file', { storage: memoryStorage(), limits: { fileSize: MAX_IMAGE_BYTES, files: 1 } }))
  async upload(@UploadedFile() file: Express.Multer.File) {
    const fileId = await this.uploads.save(file);
    return { fileId, url: imageUrl(this.config.get('PUBLIC_URL') || 'http://localhost:4000', fileId) };
  }

  // Public: serve an image. Ids never change, so browsers and CDNs can cache forever.
  @Get('images/:id')
  async image(@Param('id') id: string, @Res() res: Response) {
    const { stream, contentType, length } = await this.uploads.open(id);
    res.set({
      'Content-Type': contentType,
      'Content-Length': String(length),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    });
    stream.on('error', () => res.destroy()).pipe(res);
  }
}
