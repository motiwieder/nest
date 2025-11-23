import { Injectable } from '@nestjs/common';
import { CreateKillerDto } from './dto/create-killer.dto';
import { UpdateKillerDto } from './dto/update-killer.dto';
import { Killer } from 'src/interfaces/killer.interface';

@Injectable()
export class KillersService {
  private killers: Killer[] = [];
  private nextId = 1;

  create(createKillerDto: CreateKillerDto): Killer {
    console.log('Create Killer Dto:', createKillerDto);
    const killer: Killer = {
      id: this.nextId++,
      ...createKillerDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.killers.push(killer);
    return killer;
  }

  findAll(): Killer[] {
    return this.killers;
  }

  findOne(id: number | string) {
    return `This action returns a #${id} killer`;
  }

  update(id: number, updateKillerDto: UpdateKillerDto) {
    return `This action updates a #${id} killer`;
  }

  remove(id: number) {
    return `This action removes a #${id} killer`;
  }
}
