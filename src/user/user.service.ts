import { Model } from 'mongoose';
import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { UserCreateDto } from './dto/user-create.dto';
import { User } from './entities/user.schema';
import { UserQueryFilterDto } from './dto/user-filter.dto';

/**
 * Service for managing users
 */
@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  /**
   * Create new user
   * @param createUserDto
   * @return Promise<User>
   */
  async create(createUserDto: UserCreateDto): Promise<User> {
    const user = new this.userModel(createUserDto);
    const savedUser = await user.save();
    this.logger.log(`User created: ${JSON.stringify(savedUser)}`);
    return savedUser;
  }

  /**
   * Find all users with optional filtering and pagination
   * @param filterDto
   * @return Promise<User[]>
   */
  findAll(filterDto: UserQueryFilterDto): Promise<User[]> {
    const { name, email, phone, page = 1, limit = 20 } = filterDto;
    const query: Record<string, any> = {};

    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }
    if (email) {
      query.email = { $regex: email, $options: 'i' };
    }
    if (phone) {
      query.phone = phone;
    }

    const skip = (page - 1) * limit;

    return this.userModel
      .find(query)
      .sort({ _id: 1 })
      .skip(skip)
      .limit(limit)
      .lean()
      .exec();
  }

  /**
   * Find a single user by ID
   * @param id
   * @return Promise<User>
   */
  async findOne(id: string): Promise<User> {
    const user = await this.userModel.findById(id).lean().exec();

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
}
