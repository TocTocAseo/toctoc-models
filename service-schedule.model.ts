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

    @ManyToOne(() => Service, service => service.service, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    serviceSchedule: Service;
    
 
    @Column(() => Options)
    options: Options;
}