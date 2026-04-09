import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) { }

    async create(userData: CreateUserDto) {
        const user = this.userRepository.create(userData);
        return this.userRepository.save(user);
    }

    async findAll() {
        return this.userRepository.find();
    }

    async findById(id: string) {
        return this.userRepository.findOne({ where: { id } });
    }

    async findByEmail(email: string) {
        const user = await this.userRepository.findOne({
            where: { email }
        });
        return user;
    }

    async update(id: string, updateUserDto: UpdateUserDto) {
        const user = await this.userRepository.preload({
            id: id,
            ...updateUserDto,
        });
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        return this.userRepository.save(user);
    }
}
