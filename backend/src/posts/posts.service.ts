import { Injectable, NotFoundException } from '@nestjs/common';
import { Post } from './post.enity';
import { CreatePostDto } from './create_post.dto';
import { EditPostDto } from './edit_post.dto';
import { randomUUID } from 'crypto';
import { title } from 'process';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class PostsService {
  constructor(private readonly usersService: UsersService) {}

  private posts: Post[] = [];

  findAll(): Post[] {
    return this.posts;
  }

  findOne(id: string): Post {
    const post = this.posts.find((post) => post.id === id);

    if (!post) {
      throw new NotFoundException(`Post ${id} is not found`);
    }

    return post;
  }

  create(dto: CreatePostDto, userId: string): Post {
    const author = this.usersService.findOne(userId);

    const post: Post = {
      id: randomUUID(),
      title: dto.title,
      content: dto.content,
      author: {
        name: author.name,
        avatar: author.avatar,
      },
    };

    this.posts.push(post);

    return post;
  }

  update(id: string, dto: EditPostDto): Post {
    const post = this.findOne(id);

    if (title) {
      post.title = dto.title;
    }

    return post;
  }

  remove(id: string): void {
    const idx = this.posts.findIndex((post) => post.id === id);

    if (idx === -1) {
      throw new NotFoundException(`Post ${id} is not found`);
    }

    this.posts.splice(idx, 1);
  }
}
