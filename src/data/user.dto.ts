import { IsEmail, IsNotEmpty, IsInt, IsString, Min, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
export class User {
    @IsOptional()
    id: string;

    @IsString()
    name: string;

   @Type(() => Number)
    @IsInt({ message: 'Age must be an integer.' })
    @Min(0, { message: 'Age must be a positive number aand greater than 0.' })
    @IsNotEmpty()
    age: number;

    @IsEmail()
    email: string;
}