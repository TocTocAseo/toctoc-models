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
@Entity()
export class PropertyServiceType {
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

  @ManyToOne(() => Property, property => property.propertyServiceType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  property: Property;

  @ManyToOne(
    () => ServiceType,
    serviceType => serviceType.propertyServiceType,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  serviceType: ServiceType;

  @OneToMany(() => Order, item => item.propertyServiceTypes, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order[];

  @Column(() => Options)
  options: Options;
}
