import { Controller, Get, Query } from '@nestjs/common';
import { PostsService } from './posts.service';
import { post as Postinterface} from './interface/post.interface';

@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) {}
    @Get()
    findAll(@Query('search') search?: string): Postinterface[]{
        const extractAllPosts=this.postsService.findAll();
            if(search){
                return extractAllPosts.filter((singlePost)=>
                   singlePost.title.toLowerCase().includes(search.toLowerCase()), 
                );
            }
        return extractAllPosts;
    }
    
}
