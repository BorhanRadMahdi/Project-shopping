import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Responseutiles } from 'src/common/utils/response.utiles';
import { RegisterDto } from './dto/register.dto';
import { Public } from 'src/common/decorators/public.decorator';



@ApiTags('auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authservice: AuthService) {}

    @Public()
    @Post('login')
    @ApiOperation({ summary: 'Login user' })
    async login(@Body() dto:LoginDto) {
        return Responseutiles.success(await this.authservice.login(dto));
    }

    @Public()
    @Post('register')
    @ApiOperation({ summary: 'Register user' })
    async register(@Body() dto:RegisterDto) {
        return Responseutiles.success(await this.authservice.register(dto));
    }

    @Public()
    @Post('refresh')
    async refresh(
        @Body() body: { userId: string; refreshToken: string },
    ) {
        return Responseutiles.success(
            await this.authservice.refreshTokens(
                body.userId,
                body.refreshToken
            ),
        );
    }
}
