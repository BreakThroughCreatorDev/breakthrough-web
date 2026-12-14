import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { UploadsModule } from '../uploads/uploads.module';
import { AdminWorksController, PublicWorksController } from './works.controller';
import { WorksService } from './works.service';

@Module({
  imports: [AuthModule, UploadsModule],
  controllers: [PublicWorksController, AdminWorksController],
  providers: [WorksService],
  exports: [WorksService],
})
export class WorksModule {}
