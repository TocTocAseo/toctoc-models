import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {UserService} from './user-service.model';
@Entity()
export class UserServicePicture{
    @PrimaryGeneratedColumn()
    id:number;
 
    @Column()
    photoUrl: string;
    @ManyToOne(()=>UserService, userService => userService.UserServicePicture,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    userService: UserService;  
    @Column(() => Options)
    options: Options;
}