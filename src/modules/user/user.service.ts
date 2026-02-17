import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserDto } from '../dto/create-user.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { Role } from '../role/entities/role.entity';


@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,

        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
    ) {}

    async create(dto: CreateUserDto) {
        const user = this.userRepository.create(dto);
        return this.userRepository.save(user);
    }

    async findAll(pagination: PaginationDto) {
        const { page = 1, limit = 10 } = pagination || {};

        const [data, total] = await this.userRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
        });

        return {
            data,
            meta: {
                total,
                page,
                limit,
            },
        };
    }
    
    async findOne(id: string) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) throw new NotFoundException(`User not found`);
        return user;
    }

    async findByEmail(email: string) {
        return this.userRepository.findOne({ 
            where: { email },
            select: ['id', 'email', 'password'],
        });
    }

    async update(id: string, dto: Partial<CreateUserDto>) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) throw new NotFoundException(`User not found`);
        Object.assign(user, dto);
        return this.userRepository.save(user);
    }

    async remove(id: string) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) throw new NotFoundException(`User not found`);
        await this.userRepository.remove(user);
        return {deleted : true};
    }

    async findByIdWithRefreshToken(id: string) {
        return this.userRepository.createQueryBuilder('user')
            .where('user.id = :id', { id })
            .addSelect('user.refreshToken')
            .getOne();
    }

    async updateRefreshToken(id: string, refreshToken: string | null) {
        await this.userRepository.update(
            { id },
            { refreshToken }
        );
    }

    async assignRoles(userId: string, roleIds: string[]) {
    const user = await this.userRepository.findOne({
     where: { id: userId },
     relations: ['roles'],
     });

    if (!user) {
        throw new NotFoundException('User not found');
     }

    const roles = await this.roleRepository.find({
        where: { id: In(roleIds) },
    });

    if (roles.length !== roleIds.length) {
        throw new BadRequestException('Invalid role ids provided');
     }

    user.roles = roles;

    await this.userRepository.save(user);

    return user;
    }
}
