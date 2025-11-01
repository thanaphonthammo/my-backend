import { Controller, Post, Body, Put, Param, Delete } from '@nestjs/common';

export interface CreateUserDto {
  name: string;
  age: number;
}

export interface UpdateUserDto {
  name: string;
  age: number;
}

@Controller('users')
export class UserController {
  @Post()
  createUser(@Body() body: CreateUserDto) {
    return { message: 'User created', data: body };
  }

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
    return { message: `User ${id} updated`, data: body };
  }

  @Delete('delete/:id')
  deleteUser(@Param('id') id: string) {
    return { message: `User ${id} deleted` };
  }
}
