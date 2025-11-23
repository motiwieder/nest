import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Ip,
} from '@nestjs/common';
import { KillersService } from './killers.service';
import { CreateKillerDto } from './dto/create-killer.dto';
import { UpdateKillerDto } from './dto/update-killer.dto';

@Controller('killers')
export class KillersController {
  constructor(private killersService: KillersService) {}

  @Post()
  async create(
    @Body() createKillerDto: CreateKillerDto,
    @Ip() ip: string, // Client IP address
  ) {
    console.log('IP:', ip);
    const killer = this.killersService.create(createKillerDto);
    console.log('Killer:', killer);
    return killer;
  }

  @Get(':id')
  findOne(
    @Param('id') id: string, // URL parameter
    @Query('status') status: string, // Query parameter ?status=active
    // @Headers('user-agent') userAgent: string, // Request header
  ) {
    console.log('ID:', id); // "123"
    console.log('Status:', status); // "active"
    // console.log('User Agent:', userAgent); // "Mozilla/5.0..."

    return this.killersService.findOne(+id);
  }

  @Get()
  findAll() {
    console.log('findAll');
    return this.killersService.findAll();
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateKillerDto: UpdateKillerDto) {
    return this.killersService.update(+id, updateKillerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.killersService.remove(+id);
  }
}
