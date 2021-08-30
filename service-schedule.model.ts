import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Service} from './service.model';
import {Gift} from './gift.model';
@Entity()
export class ServiceSchedule{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 10,
    })
    open: string;

    @Column({
        length: 10,
    })
    close: string;    

    @Column({})
    date: Date;    

    @ManyToOne(() => Service, service => service.serviceSchedule, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
      service: Service;
    
 
    @Column(() => Options)
    options: Options;
}