import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceTypeHour} from './service-type-hour.model';
import {Area} from './area.model';

@Entity()
export class ServiceType{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 50,
    })
    name: string;

    @Column({
        nullable: true,
        type: 'double', precision: 8, scale: 2,
        default: 0
    })
    value: number;
    
    @OneToMany(() => ServiceTypeHour, hours => hours.serviceType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    })
    hours: ServiceTypeHour[]; 

   /* @OneToMany(() => Area, area => area.serviceType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    })
    Area: ServiceTypeHour[];  */

    @Column(() => Options)
    options: Options;
}