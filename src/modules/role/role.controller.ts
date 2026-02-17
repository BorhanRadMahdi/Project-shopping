import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { Responseutiles } from 'src/common/utils/response.utiles';

@ApiTags('Roles')
@ApiBearerAuth('access-token')
@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Permissions('user.create') // فقط super-admin که همه پرمیشن‌ها رو داره
  @Post()
  @ApiOperation({ summary: 'Create new role' })
  async create(@Body() dto: CreateRoleDto) {
    const result = await this.roleService.create(dto);
    return Responseutiles.success(result);
  }

  @Permissions('user.read')
  @Get()
  @ApiOperation({ summary: 'Get all roles' })
  async findAll() {
    const result = await this.roleService.findAll();
    return Responseutiles.success(result);
  }

  @Permissions('user.read')
  @Get(':id')
  @ApiOperation({ summary: 'Get role by id' })
  async findOne(@Param('id') id: string) {
    const result = await this.roleService.findOne(id);
    return Responseutiles.success(result);
  }

  @Permissions('user.delete')
  @Delete(':id')
  @ApiOperation({ summary: 'Delete role' })
  async remove(@Param('id') id: string) {
    const result = await this.roleService.remove(id);
    return Responseutiles.success(result);
  }
}
