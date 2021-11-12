import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Activity } from './activity.model';

import { Options } from './options.model';
import { Suborder } from './suborder.model';

@Entity()
export class SubOrderActivity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Suborder, item => item.activities, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  suborder: Suborder;

  @ManyToOne(() => Activity, item => item.activities, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activity: Activity;

  @Column(() => Options)
  options: Options;
}
