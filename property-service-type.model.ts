import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { ServiceTypeHour } from './service-type-hour.model';
import { Property } from './property.model';
import { ServiceType } from './service-type.model';
import { Service } from './service.model';
import { ServiceTypePrimaryArea } from './service-type-primary-area.model';
import { ServiceTypeSecondaryArea } from './service-type-secondary-area.model';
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
    () => ServiceTypePrimaryArea,
    primaryArea => primaryArea.propertyServiceType,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  primaryArea: ServiceTypePrimaryArea[];

  @OneToMany(
    () => ServiceTypeSecondaryArea,
    secondaryArea => secondaryArea.propertyServiceType,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  secondaryArea: ServiceTypeSecondaryArea[];

  @OneToMany(() => ServiceTypeHour, hours => hours.propertyServiceType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  hours: ServiceTypeHour[];

  @OneToMany(() => Service, service => service.propertyServiceType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  service: Service[];

  @Column(() => Options)
  options: Options;
}
