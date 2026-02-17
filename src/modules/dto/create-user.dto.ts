import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, MinLength } from "class-validator";



export class CreateUserDto {
    @ApiProperty({ example: "Ali Ahmadi" })
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: "ali@example.com" })
    @IsEmail()
    email: string;

    @ApiProperty({ example: "123456789" })
    @MinLength(6)
    password: string;
}