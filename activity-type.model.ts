import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  AfterLoad,
} from 'typeorm';

import { Options } from './options.model';
import { ActivityProperty } from './activity-property.model';
import { ActivityPropertyType } from './activity-property-type.model';
@Entity()
export class ActivityType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 50,
  })
  name: string;

  @OneToMany(() => ActivityPropertyType, item => item.activityType, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activityPropertyType: ActivityPropertyType[];

  @Column(() => Options)
  options: Options;
}
