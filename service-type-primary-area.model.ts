import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceType} from './service-type.model';
import {Area} from './area.model';
import {Property} from './property.model';
@Entity()
export class ServiceTypePrimaryArea{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(() => ServiceType, serviceType => serviceType.primaryArea, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    serviceType: ServiceType; 
 
    @ManyToOne(() => Area, area => area.primaryArea, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    area: Area; 
  
    @ManyToOne(() => Property, property => property.primaryArea, {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    })
    property: Property; 

    @Column(() => Options)
    options: Options;
}