import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { PropertyServiceType } from './property-service-type.model';
import { Area } from './area.model';
import { Property } from './property.model';
@Entity()
export class ServiceTypeSecondaryArea {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(
    () => PropertyServiceType,
    serviceType => serviceType.secondaryArea,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  propertyServiceType: PropertyServiceType;

  @ManyToOne(() => Area, area => area.primaryArea, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  area: Area;

  @Column(() => Options)
  options: Options;
}
