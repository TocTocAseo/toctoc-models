import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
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

  @Column(() => Options)
  options: Options;
}
