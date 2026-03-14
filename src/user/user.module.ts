import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { AuthService } from './auth.service';
import { DatabaseService } from 'src/db/database.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // đăng ký User entity với TypeORM
  controllers: [UserController],
  providers: [UserService, AuthService, DatabaseService],
  exports: [UserService] // cho các module khác sử dụng UserService
})
export class UserModule {}
