import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ProductModule } from './product/product.module';
import { PostModule } from './post/post.module';
import { RepoModule } from './repo/repo.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/user.entity';
import { Product } from './entities/product';
@Module({
  imports: 
  [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'nestjs_db',
      entities: [User,Product], // danh sách các entity sẽ ánh xạ với bảng trong database
      autoLoadEntities: true, // tự động load entity từ các module đã import
      synchronize: true, // tự động tạo bảng dựa trên entity, chỉ nên dùng trong development
    }),
    UserModule,
    ProductModule, 
    PostModule, 
    RepoModule,

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
