import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Activity } from './activity.model';

import { Options } from './options.model';
import { Order } from './order.model';

@Entity()
export class OrderActivity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Order, item => item.activities, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @ManyToOne(() => Activity, item => item.activities, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activity: Activity;

  @Column(() => Options)
  options: Options;
}
