import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Gift} from './gift.model';
import {UserService} from './user-service.model';
@Entity()
export class UserServiceGift{
    @PrimaryGeneratedColumn()
    id:number;
 
    @ManyToOne(() => Gift, gift => gift.userServiceGift, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    gift: Gift;
    @ManyToOne(() => UserService, userService => userService.userServiceGift, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    userService: UserService;
    @Column(() => Options)
    options: Options;
}