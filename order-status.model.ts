import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { GiftProperty } from './gift-property.model';

import { Options } from './options.model';
import { Order } from './order.model';

@Entity()
export class OrderStatus {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 50,
  })
  name: string;

  @OneToMany(() => Order, item => item.orderStatus, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order[];

  @Column(() => Options)
  options: Options;
}
