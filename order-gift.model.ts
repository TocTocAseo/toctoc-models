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
export class OrderGift {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Order, item => item.gifts, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @ManyToOne(() => GiftProperty, item => item.orderGifts, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  gift: GiftProperty;

  @Column(() => Options)
  options: Options;
}
