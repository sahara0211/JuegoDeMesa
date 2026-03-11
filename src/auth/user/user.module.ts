import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from '../entities/user.entity';
import { RoleModule } from '../role/role.module'; 

import { UserService } from './user.service';
import { UserController } from './user.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([User]), 
        RoleModule 
    ],
    providers: [UserService],
    controllers: [UserController],
    exports: [UserService], // Lo añadi por si GamesModule necesita usuarios, realmente no se si este bien
})
export class UserModule {}