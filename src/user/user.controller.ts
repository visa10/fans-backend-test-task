import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UsePipes,
  ValidationPipe,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserCreateDto } from './dto/user-create.dto';
import { User } from './entities/user.schema';
import { UserQueryFilterDto } from './dto/user-filter.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller({
  version: '1',
})
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('add-user')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  create(@Body() createUserDto: UserCreateDto): Promise<User> {
    return this.userService.create(createUserDto);
  }

  @Get('get-users')
  findAll(@Query() filterDto: UserQueryFilterDto): Promise<User[]> {
    return this.userService.findAll(filterDto);
  }

  @Get('get-user/:id')
  findOne(@Param('id') id: string): Promise<User> {
    return this.userService.findOne(id);
  }
}
