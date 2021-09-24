import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { ServiceSchedule } from './service-schedule.model';
import { PropertyServiceType } from './property-service-type.model';
import { User } from './user.model';
@Entity()
export class Service {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToMany(
    () => ServiceSchedule,
    serviceSchedule => serviceSchedule.service,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  serviceSchedule: ServiceSchedule[];

  @ManyToOne(
    () => PropertyServiceType,
    propertyServiceType => propertyServiceType.service,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  propertyServiceType: PropertyServiceType[];

  @ManyToOne(() => User, user => user.service, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  user: User;

  @Column(() => Options)
  options: Options;
}
