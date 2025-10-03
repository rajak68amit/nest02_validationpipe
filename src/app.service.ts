import { Body, Injectable } from '@nestjs/common';
import { User } from './data/user.dto';
@Injectable()
export class AppService {
 
  private users: User[] = [];

  getUsers(): User[] {
    return this.users;
  }

  addUser(user: User): string {
    this.users.push(user);
     return 'This action adds a new user';
  }

  removeUser(userid: string): string {
    this.users = this.users.filter(user => user.id !== userid);
    return "User removed";
  }

 updateUserService(id:string,user:User):string{
  let index = this.users.findIndex(currentUser=>{
    return currentUser.id == id;
  });
  this.users[index] = user;
  return "User updated";

 }

}
