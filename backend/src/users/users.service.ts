import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.entity';
import { EditUserDto } from './edit_user.dto';

@Injectable()
export class UsersService {
  users: User[] = [];

  findAll(): User[] {
    return this.users;
  }

  findOne(id: string): User {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException(`User ${id} is not found`);
    }

    return user;
  }

  update(id: string, dto: EditUserDto): User {
    const user = this.findOne(id);

    user.about = dto.name;
    user.about = dto.password;
    user.about = dto.avatar;

    if (dto.email) {
      user.about = dto.email;
    }

    if (dto.about) {
      user.about = dto.about;
    }

    return user;
  }
}
