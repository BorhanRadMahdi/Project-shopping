import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty } from "class-validator";


export class LoginDto{
    @ApiProperty({ example: "ali@example.com" })
    @IsEmail()
    email: string;

    @ApiProperty({ example: "123456789" })
    @IsNotEmpty()
    password: string;
}