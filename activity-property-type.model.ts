import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ActivityProperty } from './activity-property.model';
import { Activity } from './activity.model';
import { Options } from './options.model';
import { PropertyServiceType } from './property-service-type.model';
import { Property } from './property.model';

@Entity()
export class ActivityPropertyType {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => ActivityProperty, item => item.activityPropertyTypes, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activityProperty: ActivityProperty;

  @ManyToOne(() => PropertyServiceType, item => item.activityPropertyType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  propertyServiceType: PropertyServiceType;

  @Column(() => Options)
  options: Options;
}
