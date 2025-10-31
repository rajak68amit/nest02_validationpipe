
import { AppModule } from './../app.module';
import { NestFactory } from '@nestjs/core';
import { getDataSourceToken } from '@nestjs/typeorm';
import { DataSource, DataSourceOptions } from 'typeorm';
import { runSeeders, SeederOptions } from 'typeorm-extension';
import { PropertyFactory } from './property.factory';
import { UserFactory } from './user.factory';
import { PropertyFeatureFactory } from './propertyFeature.factory';
import { MainSeeder } from './main.seeder';

async function bootstrap() {

const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(getDataSourceToken());

 // Register factories and run seeders
  (dataSource as any).options.factories = [
    PropertyFactory,
    UserFactory,
    PropertyFeatureFactory,
  ];
  (dataSource as any).options.seeds = [MainSeeder];

  await runSeeders(dataSource);
  await app.close();

}

bootstrap();
