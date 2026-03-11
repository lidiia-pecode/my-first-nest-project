import { IsInt, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Name must be a string' })
  @MinLength(3, { message: 'Name must be at least 3 characters long' })
  name: string;

  @IsString({ message: 'Bio must be a string' })
  @MinLength(10, { message: 'Bio must be at least 10 characters long' })
  bio: string;

  @IsInt({ message: 'Age must be an integer' })
  age: number;
}
