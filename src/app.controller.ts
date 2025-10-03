import { Controller, Get, Post, Body, Delete, UsePipes, ValidationPipe } from '@nestjs/common';
import { AppService } from './app.service';
import  { User } from './data/user.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('/users')
  
   @UsePipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }))
  createUser(@Body() user: User): string {
    return this.appService.addUser(user)
  }

  @Get('/users')
  getUsers(): User[] {
    return this.appService.getUsers();
  }

  @Delete('/users')
  deleteUser(@Body('id') userid: string): string {
    return this.appService.removeUser(userid);
  }


}
