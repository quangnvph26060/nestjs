import { Controller, Get, Post, Body, Param, Query, Patch, Delete } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthService } from './auth.service';

@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
  ) {}

  @Post()
  create(@Body() body: any) {
    return this.userService.create(body);
  }
  
  @Get()
  index() {
    return this.userService.findAll();
  }

  @Get('all')
  index2() {
    return this.userService.getUserCreate();
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.userService.update(parseInt(id), body);
  }
  
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userService.delete(parseInt(id));
  }

  @Get('detail')
  find(@Query('name') name: any, @Query('email') email: any) {
    return {
      name: name,
      email: email,
    };
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.userService.findUserOnce(parseInt(id));
  }
}
