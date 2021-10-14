import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Order } from './order.model';

@Entity()
export class OrderExtra {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 50,
  })
  name: string;

  @Column({
    length: 230,
  })
  description: string;

  @Column({
    length: 250,
  })
  picture: string;

  @ManyToOne(() => Order, item => item.orderExtras, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @Column(() => Options)
  options: Options;
}
