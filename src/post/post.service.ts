import { Injectable } from '@nestjs/common';

@Injectable()
export class PostService {
    getPost(): string {
        return 'This is the post service';
    }
    findPostById(id: string): string {
        return `This is the post with id ${id}`;
    }   
}
