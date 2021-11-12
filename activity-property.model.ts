import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ActivityPropertyType } from './activity-property-type.model';
import { Activity } from './activity.model';
import { Options } from './options.model';
import { Property } from './property.model';

@Entity()
export class ActivityProperty {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Property, item => item.activityProperties, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  property: Property;

  @ManyToOne(() => Activity, item => item.activities, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activity: Activity;

  @OneToMany(() => ActivityPropertyType, item => item.activityProperty, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activityPropertyTypes: ActivityPropertyType[];

  @Column(() => Options)
  options: Options;
}
