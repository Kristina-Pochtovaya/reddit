import { IsString, MaxLength } from 'class-validator';

export class EditPostDto {
  @IsString()
  @MaxLength(100)
  title: string;
}
