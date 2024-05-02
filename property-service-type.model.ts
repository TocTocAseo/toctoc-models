import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  AfterLoad,
} from 'typeorm';

import { Options } from './options.model';
import { Property } from './property.model';
import { ServiceType } from './service-type.model';
import { Order } from './order.model';
import { ServiceTypeHour } from './service-type-hour.model';
import { PropertyServiceArea } from './property-service-area.model';
import { ActivityPropertyType } from './activity-property-type.model';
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

  @OneToMany(
    () => ServiceTypeHour,
    serviceType => serviceType.propertyServiceType,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  hours: ServiceTypeHour[];

  @OneToMany(() => Order, item => item.propertyServiceTypes, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order[];

  @OneToMany(() => PropertyServiceArea, item => item.propertyServiceTypes, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  propertyServiceArea: PropertyServiceArea[];

  @OneToMany(() => ActivityPropertyType, item => item.propertyServiceType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activityPropertyType: ActivityPropertyType[];

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column(() => Options)
  options: Options;

  @AfterLoad()
  setData() {
    this.description = this.description || '';
  }
}
