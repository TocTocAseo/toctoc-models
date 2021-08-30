import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceArea} from './service-area.model';
import { AreaDescriptionItem } from './area-description-item.model';
import { PropertyServiceType } from './property-service-type.model';
import { PropertyMachine } from './property-machine.model';
import { ServiceTypePrimaryArea } from './service-type-primary-area.model';
import { ServiceTypeSecondaryArea } from './service-type-secondary-area.model';
@Entity()
export class Property{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 50,
    })
    name: string;

    @Column({
        length: 400,
    })
    description: string;    

    @Column({
        length: 250
    })
    photoUrl: string;
   
    @Column({
        default: false,
      })
    hasMachine: boolean;
      
    @OneToMany(() => PropertyServiceType, propertyServiceType => propertyServiceType.property, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    propertyServiceType: PropertyServiceType[];


    @OneToMany(() => PropertyMachine, propertyMachine => propertyMachine.property, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    propertyMachine: PropertyMachine[];
    
    /* @OneToMany(() => ServiceTypePrimaryArea, primaryArea => primaryArea.property, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        })
    primaryArea: ServiceTypePrimaryArea[]; 

    @OneToMany(() => ServiceTypeSecondaryArea, secondaryArea => secondaryArea.property, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        })
    secondaryArea: ServiceTypeSecondaryArea[];      */
   /* @OneToMany(() => ServiceType, serviceType =>  serviceType.hours, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    serviceType: ServiceType[]; */
    @Column(() => Options)
    options: Options;
}