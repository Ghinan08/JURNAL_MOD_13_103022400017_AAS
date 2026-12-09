import { Controller, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AiService } from './ai.service';

@Controller('ai')
@UseGuards(JwtAuthGuard) // semua route di controller ini wajib login
export class AiController {
  constructor(private readonly aiService: AiService) {}

  // Jurnal Tugas 1: tambahkan route POST /ai/suggest-priority di sini.
}
