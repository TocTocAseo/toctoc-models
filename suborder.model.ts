import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Order } from './order.model';
import { SuborderStatus } from './suborder-status.model';
@Entity()
export class Suborder {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  startHour: number;

  @Column()
  endHour: number;

  @Column({})
  date: Date;

  @ManyToOne(() => Order, item => item.suborders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @OneToMany(() => SuborderStatus, item => item.suborder, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  suborderStatuses: SuborderStatus[];

  @Column(() => Options)
  options: Options;
}
