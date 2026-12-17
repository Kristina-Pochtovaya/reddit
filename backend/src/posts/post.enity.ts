import { IsIn, IsString } from 'class-validator';

export const contentTypes = {
  text: 'text',
  link: 'link',
  image: 'image',
} as const;

export class PostContent {
  @IsIn(Object.keys(contentTypes))
  type: keyof typeof contentTypes;

  @IsString()
  data: string;
}

export class Author {
  name: string;
  avatar: string;
}

export class Post {
  id: string;
  author: Author;
  title: string;
  content: PostContent;
}
