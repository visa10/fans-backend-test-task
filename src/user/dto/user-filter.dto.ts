import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from './pagination.dto';

export class UserQueryFilterDto extends PaginationDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}
