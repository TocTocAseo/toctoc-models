import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {User} from './user.model';

@Entity()
export class UserNotification{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 50,
        default: 'Notificación'
    })
    title: string;
    
    @Column({
        length: 200,
    })
    message: string;

    @Column({
        length:50,
        default: 'push'
    })
    channel: string;

    @ManyToOne(()=> User, user => user.notifications,{
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    user: User;

    @Column(() => Options)
    options: Options;
}