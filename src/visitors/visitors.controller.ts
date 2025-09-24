import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { VisitorsService } from './visitors.service';
import { CreateVisitorDto } from './dto/create-visitor.dto';
import { QueryVisitorDto } from './dto/query-visitor.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('visitors')
export class VisitorsController {
  constructor(private readonly visitorsService: VisitorsService) { }

  @Post()
  async create(@Body() createVisitorDto: CreateVisitorDto) {
    console.log(JSON.stringify(createVisitorDto))
    return await this.visitorsService.create(createVisitorDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(@Query() queryDto: QueryVisitorDto) {
    return await this.visitorsService.findAll(queryDto);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string) {
    return await this.visitorsService.findOne(id);
  }
}