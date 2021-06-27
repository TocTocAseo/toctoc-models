import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {UserProfessional} from './user-professional.model';

@Entity()
export class UserProfessionalNotification{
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
    @Column({
        length: 20
    })
    application: string;

    @ManyToOne(()=> UserProfessional, userProfessional => userProfessional.notifications,{
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    userProfessional: UserProfessional;

    @Column(() => Options)
    options: Options;
}