import { Column,Entity,OneToMany,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {ServiceArea} from './service-area.model';
import { AreaDescriptionItem } from './area-description-item.model';
import { ServiceTypeSecondaryArea } from './service-type-secondary-area.model';
import { ServiceTypePrimaryArea } from './service-type-primary-area.model';
// import { AreaDescriptionItem } from './area-description-item.model';
@Entity()
export class Area{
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
        length: 200,
        nullable: true
    })
    aditionalText: string;  
    @Column({
        length: 5,
        default: 'no'
    })
    aditionalArea: string;      
    @Column({
        length: 250
    })
    photoUrl: string;
   

    @Column({
        length: 250
    })
    icon: string;
    @Column({
        nullable: true,
        type: 'double', precision: 10, scale: 2,
        default: 0
    })
    value: number;
    @Column({
        default: 0
    })
    quantity: number;     

    @OneToMany(() => ServiceArea, servicearea => servicearea.area, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    servicearea: ServiceArea[];

    @OneToMany(() => AreaDescriptionItem, areaDescriptionItem => areaDescriptionItem.area, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    areaDescriptionItem: AreaDescriptionItem[];

    @OneToMany(() => ServiceTypeSecondaryArea, secondaryArea => secondaryArea.area, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
      secondaryArea: ServiceTypePrimaryArea[]; 
      
      @OneToMany(() => ServiceTypePrimaryArea, primaryArea => primaryArea.area, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
      primaryArea: ServiceTypePrimaryArea[];       
   /* @OneToMany(() => ServiceType, serviceType => serviceType.hours, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    serviceType: ServiceType[]; */
    @Column(() => Options)
    options: Options;
}