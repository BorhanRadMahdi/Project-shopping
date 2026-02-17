import { Injectable, OnModuleInit } from '@nestjs/common';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Role } from 'src/modules/role/entities/role.entity';
import { Permission } from 'src/modules/role/entities/permission.entity';
import { User } from 'src/modules/entities/user.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(private dataSource: DataSource) {}

  async onModuleInit() {
    await this.seed();
  }

  async seed() {
    const roleRepo = this.dataSource.getRepository(Role);
    const permissionRepo = this.dataSource.getRepository(Permission);
    const userRepo = this.dataSource.getRepository(User);

    const permissionsList = [
      'user.create',
      'user.read',
      'user.update',
      'user.delete',
    ];

    const permissions: Permission[] = [];

    for (const name of permissionsList) {
      let permission = await permissionRepo.findOne({ where: { name } });

      if (!permission) {
        permission = permissionRepo.create({ name });
        await permissionRepo.save(permission);
      }

      permissions.push(permission);
    }

    let superAdminRole = await roleRepo.findOne({
      where: { name: 'super-admin' },
      relations: ['permissions'],
    });

    if (!superAdminRole) {
      superAdminRole = roleRepo.create({
        name: 'super-admin',
        permissions,
      });

      await roleRepo.save(superAdminRole);
    }

    let userRole = await roleRepo.findOne({
      where: { name: 'user' },
      relations: ['permissions'],
    });

    if (!userRole) {
      userRole = roleRepo.create({
        name: 'user',
        permissions: permissions.filter(p => p.name === 'user.read'),
      });

      await roleRepo.save(userRole);
    }

    const adminEmail = 'admin@admin.com';

    let adminUser = await userRepo.findOne({
      where: { email: adminEmail },
      relations: ['roles'],
    });

    if (!adminUser) {
      const hashedPassword = await bcrypt.hash('Admin123!', 10);

      adminUser = userRepo.create({
        email: adminEmail,
        password: hashedPassword,
        roles: [superAdminRole],
      });

      await userRepo.save(adminUser);

      console.log('✅ Super Admin Created');
      console.log('📧 Email:', adminEmail);
      console.log('🔑 Password: Admin123!');
    }
  }
}
