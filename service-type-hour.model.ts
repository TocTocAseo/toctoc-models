import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceType} from './service-type.model';


@Entity()
export class ServiceTypeHour{
    @PrimaryGeneratedColumn()
    id:number;


    @ManyToOne(() => ServiceType, serviceType => serviceType.hours, {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    })
    serviceType: ServiceType; 

    @Column({
      length: 10,
    })
    open: string;

    @Column({
      length: 10,
    })
    close: string;  
 
    @Column(() => Options)
    options: Options;
}