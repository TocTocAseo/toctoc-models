import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceSchedule} from './service-schedule.model';
import {Gift} from './gift.model';
import {User} from './user.model';
@Entity()
export class Service{
    @PrimaryGeneratedColumn()
    id:number;


    @OneToMany(() => ServiceSchedule, serviceSchedule => serviceSchedule.serviceSchedule, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    })
    service: ServiceSchedule[]; 

    @OneToMany(()=>Gift, gift => gift.service,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    gift: Gift[];

    @ManyToOne(()=>User, user => user.service,{
        onDelete:'CASCADE',
        onUpdate:'CASCADE'
    })
    user: User;

    @Column(() => Options)
    options: Options;
}