import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNumber, IsOptional } from "class-validator";



export class PaginationDto {
    @ApiPropertyOptional({example: 1})
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    page?: number = 1;

    @ApiPropertyOptional({example: 10})
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    limit?: number = 10;
}