import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Area } from './area.model';
import { Order } from './order.model';
@Entity()
export class OrderSecondaryArea {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Order, item => item.orderSecondaryAreas, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @ManyToOne(() => Area, area => area.secondaryArea, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  area: Area;

  @Column(() => Options)
  options: Options;
}
