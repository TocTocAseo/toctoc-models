import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceArea} from './service-area.model';
import {ServiceSchedule} from './service-schedule.model';
import {Gift} from './gift.model';
import {User} from './user.model';
@Entity()
export class Service{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 50,
    })
    name: string;

    @Column({
        length: 50,
    })
    description: string;    

    @Column({
        length: 250
    })
    photoUrl: string;

    @OneToMany(() => ServiceArea, servicearea => servicearea.service, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
      servicearea: ServiceArea[];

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
    user: User[];

    @Column(() => Options)
    options: Options;
}