import { Controller, Get, Post as PostDecorator, Body, Param, Delete, Put, Query } from '@nestjs/common';
import { PostsService, Post } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  findAll(@Query('userId') userId?: string) {
    if (userId) {
      return this.postsService.findByUserId(+userId);
    }
    return this.postsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(+id);
  }

  @PostDecorator()
  create(@Body() post: Omit<Post, 'id'>) {
    return this.postsService.create(post);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() post: Partial<Omit<Post, 'id'>>) {
    return this.postsService.update(+id, post);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(+id);
  }
}
