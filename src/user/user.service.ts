import { Injectable, Scope } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DatabaseService } from 'src/db/database.service';
import { User } from './user.entity';
import { Repository } from 'typeorm';


@Injectable() //thêm vào scope: Scope.REQUEST thì service được khởi tạo mới mỗi khi tiếp nhận một request mới
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>
   
  ) {}
  private users: Array<{ id: number; name: string; email: string }> = [];

  // get all users
  findAll() {    
    return this.userRepository.find();
  }

  //add 
  create(userData: Partial<User>) {
    // validate userData here if needed
    const user = this.userRepository.create(userData);
    return this.userRepository.save(user);
  }

  // find user by id
  findUserOnce(id: number) {
    return this.userRepository.findOneBy({ id });
  }

  // edit user
  async update(id: number, userData: Partial<User>) {
    await this.userRepository.update(id, userData);
    return this.userRepository.findOneBy({ id });
  }
  // delete user
  async delete(id: number) {
    await this.userRepository.delete(id);
    return { message: 'User deleted successfully' };
  }







  getUser() {
     //return this.databaseService.findAll();
      return ['User 1', 'User 2', 'User 3'];
  }
  createUser(name: string, email: string) {
    const newUser = {
      id: this.users.length + 1,
      name: name,
      email: email,
    };

    this.users.push(newUser);

    return {
      message: 'User created successfully',
      data: newUser,
    };
  }
  getUserCreate() {
    return this.users;
  }

  findUserById(id: number) {
    return this.users.find(user => user.id === id) ?? { message: 'User not found', data: null };
  }
}
