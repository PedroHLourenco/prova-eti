import { Type, Transform } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class CreateDestinationInTripDto {
  @IsString()
  @IsNotEmpty()
  name!: string;
}

export class CreateTripDto {
  @IsString()
  name!: string;

  @IsString()
  startDate!: string;

  @IsString()
  endDate!: string;

  @IsNumber()
  @Transform(({ value }) => parseFloat(value))
  price!: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDestinationInTripDto)
  destinations?: CreateDestinationInTripDto[];
}
