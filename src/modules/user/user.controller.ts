import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { UserService } from './user.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { Responseutiles } from 'src/common/utils/response.utiles';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { AssignRoleDto } from './dto/assign-role.dto';


@UseGuards(JwtAuthGuard)
@ApiTags('Users')
@ApiBearerAuth('access-token')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}


  @Permissions('user.create')
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  async create(@Body() dto: CreateUserDto) {
    const result = await this.userService.create(dto);
    return Responseutiles.success(result);
  }


  @Permissions('user.read')
  @Get()
  @ApiOperation({ summary: 'Get users with pagination' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiResponse({ status: 200, description: 'Users fetched successfully' })
  async findAll(@Query() pagination: PaginationDto) {
    const result = await this.userService.findAll(pagination);
    return Responseutiles.success(result);
  }


  @Permissions('user.read')
  @Get(':id')
  @ApiOperation({ summary: 'Get user by id' })
  @ApiParam({ name: 'id', description: 'User UUID' })
  @ApiResponse({ status: 200, description: 'User fetched successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async findOne(@Param('id') id: string) {
    const result = await this.userService.findOne(id);
    return Responseutiles.success(result);
  }


  @Permissions('user.update')
  @Put(':id')
  @ApiOperation({ summary: 'Update user' })
  @ApiParam({ name: 'id', description: 'User UUID' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
  ) {
    const result = await this.userService.update(id, dto);
    return Responseutiles.success(result);
  }

  
  @Permissions('user.delete')
  @Delete(':id')
  @ApiOperation({ summary: 'Delete user' })
  @ApiParam({ name: 'id', description: 'User UUID' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  async remove(@Param('id') id: string) {
    const result = await this.userService.remove(id);
    return Responseutiles.success(result);
  }


  @Permissions('user.update')
  @Put(':id/roles')
  @ApiOperation({ summary: 'Assign roles to user' })
  @ApiParam({ name: 'id', description: 'User UUID' })
  async assignRoles(
    @Param('id') id: string,
    @Body() dto: AssignRoleDto,
  ) {
    const result = await this.userService.assignRoles(
      id,
      dto.roleIds,
    );

    return Responseutiles.success(result);
  }
}
