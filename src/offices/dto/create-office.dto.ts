import { IsOptional, IsString } from 'class-validator';

export class CreateOfficeDto {
  @IsString()
  name!: string;

  @IsString()
  city!: string;

  @IsString()
  country!: string;

  @IsString()
  @IsOptional()
  address?: string;
}
