import {
  IsDefined,
  IsObject,
  IsString,
  IsUUID,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { PostContent } from './post.enity';
import { Type } from 'class-transformer';

export class CreatePostDto {
  @IsString()
  @MaxLength(100)
  title: string;

  @IsDefined()
  @IsObject()
  @ValidateNested()
  @Type(() => PostContent)
  content: PostContent;

  @IsUUID('4')
  author: string;
}
