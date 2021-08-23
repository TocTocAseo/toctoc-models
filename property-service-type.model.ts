import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceArea} from './service-area.model';
import { Property } from './property.model';
import { ServiceType } from './service-type.model';

@Entity()
export class PropertyServiceType{
    @PrimaryGeneratedColumn()
    id:number;

      
    @ManyToOne(() => Property, property => property.propertyServiceType, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    property: Property; 

    @ManyToOne(() => ServiceType, serviceType => serviceType.propertyServiceType, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
      serviceType: ServiceType; 

    @Column(() => Options)
    options: Options;
}