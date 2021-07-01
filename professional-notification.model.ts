import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Professional} from './professional.model';

@Entity()
export class ProfessionalNotification{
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

    @ManyToOne(()=> Professional, professional => professional.notifications,{
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    professional: Professional;

    @Column(() => Options)
    options: Options;
}