import { IsString, IsDateString, IsOptional, Length } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @Length(3, 255)
  name: string;

  @IsString()
  @Length(10, 2000)
  description: string;

  @IsDateString()
  date: string;
}