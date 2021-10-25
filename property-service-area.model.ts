import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Property } from './property.model';
import { ServiceType } from './service-type.model';
import { Order } from './order.model';
import { ServiceTypeHour } from './service-type-hour.model';
import { PropertyServiceType } from './property-service-type.model';
import { Area } from './area.model';
@Entity()
export class PropertyServiceArea {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    nullable: true,
    type: 'double',
    precision: 10,
    scale: 2,
    default: 0,
  })
  price: number;

  @ManyToOne(() => PropertyServiceType, item => item.propertyServiceArea, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  propertyServiceTypes: PropertyServiceType;

  @ManyToOne(() => Area, item => item.propertyServiceArea, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  area: Area;

  @Column(() => Options)
  options: Options;
}
