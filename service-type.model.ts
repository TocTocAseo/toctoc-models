import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Area } from './area.model';

import { PropertyServiceType } from './property-service-type.model';
import { Order } from './order.model';
import { ServiceTypeHour } from './service-type-hour.model';
import { ServiceTypeArea } from './service-type-area.model';

@Entity()
export class ServiceType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 50,
  })
  name: string;

  @OneToMany(
    () => PropertyServiceType,
    propertyserviceType => propertyserviceType.serviceType,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  propertyServiceType: PropertyServiceType[];

  @OneToMany(() => ServiceTypeArea, item => item.serviceType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  serviceTypeAreas: ServiceTypeArea[];

  @Column(() => Options)
  options: Options;
}
