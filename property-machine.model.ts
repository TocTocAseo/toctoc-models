import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceArea} from './service-area.model';
import { AreaDescriptionItem } from './area-description-item.model';
import { Property } from './property.model';
import { Machine } from './machine.model';

@Entity()
export class PropertyMachine{
    @PrimaryGeneratedColumn()
    id:number;


    @ManyToOne(() => Property, property => property.propertyMachine, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    property: Property;

    @ManyToOne(() => Machine, machine => machine.propertyMachine, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    machine: Machine;

   /* @OneToMany(() => ServiceType, serviceType => serviceType.hours, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    serviceType: ServiceType[]; */
    @Column(() => Options)
    options: Options;
}