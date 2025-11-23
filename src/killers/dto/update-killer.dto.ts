import { PartialType } from '@nestjs/mapped-types';
import { CreateKillerDto } from './create-killer.dto';

export class UpdateKillerDto extends PartialType(CreateKillerDto) {}
