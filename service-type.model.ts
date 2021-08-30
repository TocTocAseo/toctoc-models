import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {Area} from './area.model';

import {PropertyServiceType} from './property-service-type.model';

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
        type: 'double', precision: 10, scale: 2,
        default: 0
    })
    price: number;



    @OneToMany(() => PropertyServiceType, propertyserviceType => propertyserviceType.serviceType, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        })
    propertyServiceType: PropertyServiceType[];

    @Column(() => Options)
    options: Options;
}