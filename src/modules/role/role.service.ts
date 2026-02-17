import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';

import { Role } from './entities/role.entity';
import { Permission } from './entities/permission.entity';
import { CreateRoleDto } from './dto/create-role.dto';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepo: Repository<Role>,

    @InjectRepository(Permission)
    private readonly permissionRepo: Repository<Permission>,
  ) {}

  async create(dto: CreateRoleDto) {
    const existing = await this.roleRepo.findOne({
      where: { name: dto.name },
    });

    if (existing) {
      throw new BadRequestException('Role already exists');
    }

    const permissions = await this.permissionRepo.find({
      where: { name: In(dto.permissions) },
    });

    if (permissions.length !== dto.permissions.length) {
      throw new BadRequestException('Invalid permissions provided');
    }

    const role = this.roleRepo.create({
      name: dto.name,
      permissions,
    });

    return this.roleRepo.save(role);
  }

  async findAll() {
    return this.roleRepo.find({
      relations: ['permissions'],
    });
  }

  async findOne(id: string) {
    const role = await this.roleRepo.findOne({
      where: { id },
      relations: ['permissions'],
    });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    return role;
  }

  async remove(id: string) {
    const role = await this.roleRepo.findOne({ where: { id } });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    await this.roleRepo.remove(role);
    return { message: 'Role deleted successfully' };
  }
}
