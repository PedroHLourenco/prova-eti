import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateDestinationDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsInt()
  tripId!: number;
}