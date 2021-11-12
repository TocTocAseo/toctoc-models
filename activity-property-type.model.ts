import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ActivityProperty } from './activity-property.model';
import { ActivityType } from './activity-type.model';
import { Activity } from './activity.model';
import { Options } from './options.model';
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

  @ManyToOne(() => ActivityType, item => item.activityPropertyType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activityType: ActivityType;

  @Column(() => Options)
  options: Options;
}
