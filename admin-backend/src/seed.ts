import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { WorksService } from './works/works.service';

// `npm run seed`: adds the 9 sample projects if the "works" table is empty.
async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error', 'warn'] });
  const result = await app.get(WorksService).seedIfEmpty();
  console.log(
    result.inserted
      ? `Added ${result.inserted} sample projects.`
      : `Skipped: the database already has ${result.existing} project(s).`,
  );
  await app.close();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
