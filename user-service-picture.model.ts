import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {UserService} from './user-service.model';
@Entity()
export class UserServicePicture{
    @PrimaryGeneratedColumn()
    id:number;
 
    @Column()
    photoUrl: string;

    @Column(() => Options)
    options: Options;
}