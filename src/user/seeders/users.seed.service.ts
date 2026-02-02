import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { faker } from '@faker-js/faker';
import { User } from '../entities/user.schema';

@Injectable()
export class UsersSeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(UsersSeedService.name);

  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async onApplicationBootstrap() {
    await this.seedIfNeeded();
  }

  private async seedIfNeeded() {
    const count = await this.userModel.estimatedDocumentCount();

    if (count > 0) {
      this.logger.log('Users already exist, skipping seed');
      return;
    }

    this.logger.log('Database empty. Starting users seed');
    await this.seedUsers();
    this.logger.log('Users seed completed');
  }

  private async seedUsers() {
    const batchSize = 5_000;
    const totalUsers = 2_000_000;

    for (let i = 0; i < totalUsers; i += batchSize) {
      const users = Array.from({ length: batchSize }, (_, idx) => ({
        name: faker.person.fullName(),
        email: 'user_' + (i + idx) + '@test.com',
        phone: faker.phone.number(),
        birthDate: faker.date.birthdate({ min: 18, max: 80, mode: 'age' }),
      }));

      try {
        await this.userModel.insertMany(users);
        this.logger.log(`Inserted ${i + batchSize}/${totalUsers} users`);
      } catch (error) {
        this.logger.error('Error: ' + error);
      }
    }
  }
}
