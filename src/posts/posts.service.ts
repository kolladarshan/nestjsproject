import { Injectable } from '@nestjs/common';
import { title } from 'process';
import { post } from './interface/post.interface';

@Injectable()
export class PostsService {
    private posts: post[] = [
    {
        id:1,
        title:"First Post",
        content:"This is the first post.",
        author:"Darshan",
        createdAt:new Date(),
        updatedAt:new Date(),
    }
];
findAll(): post[] {
return this.posts;

}
}
