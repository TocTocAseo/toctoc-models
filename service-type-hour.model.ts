import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { PropertyServiceType } from './property-service-type.model';

@Entity()
export class ServiceTypeHour {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(
    () => PropertyServiceType,
    propertyServiceType => propertyServiceType.hours,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  propertyServiceType: PropertyServiceType;

  @Column({
    length: 10,
  })
  open: string;

  @Column({
    length: 10,
  })
  close: string;

  @Column(() => Options)
  options: Options;
}
