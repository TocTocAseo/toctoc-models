import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { GiftMachine } from './gift-machine.model';
import { GiftDiscount } from './gift-discount.model';
import { Property } from './property.model';
import { Order } from './order.model';
@Entity()
export class Gift {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  start: number;

  @Column()
  end: number;

  @OneToMany(() => GiftMachine, giftMachine => giftMachine.gift, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  giftMachine: GiftMachine[];

  @OneToMany(() => GiftDiscount, giftDiscount => giftDiscount.gift, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  giftDiscount: GiftDiscount[];

  @ManyToOne(() => Property, property => property.gifts, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  property: Property;

  @ManyToOne(() => Order, item => item.gifts, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  order: Order;

  @Column(() => Options)
  options: Options;
}
