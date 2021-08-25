import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceTypeHour} from './service-type-hour.model';
import {Area} from './area.model';
import {ServiceTypePrimaryArea} from './service-type-primary-area.model';
import {ServiceTypeSecondaryArea} from './service-type-secondary-area.model';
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
    
    @OneToMany(() => ServiceTypeHour, hours => hours.serviceType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    })
    hours: ServiceTypeHour[]; 
    
    @OneToMany(() => ServiceTypePrimaryArea, primaryArea => primaryArea.serviceType, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        })
    primaryArea: ServiceTypePrimaryArea[]; 

    @OneToMany(() => ServiceTypeSecondaryArea, secondaryArea => secondaryArea.serviceType, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        })
    secondaryArea: ServiceTypeSecondaryArea[]; 

    @OneToMany(() => PropertyServiceType, propertyserviceType => propertyserviceType.serviceType, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        })
    propertyServiceType: PropertyServiceType[];

    @Column(() => Options)
    options: Options;
}