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
import { OrderGift } from './order-gift.model';
import { GiftReinforcement } from './gift-reinforcement.model';
import { GiftType } from '../enums/gift-type.enum';
@Entity()
export class Gift {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  start: number;

  @Column()
  end: number;

  @Column({
    type: 'enum',
    enum: GiftType,
    default: GiftType.Discount,
  })
  giftType: GiftType;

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

  @OneToMany(() => OrderGift, item => item.gift, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  orderGifts: OrderGift[];

  @OneToMany(() => GiftReinforcement, item => item.gift, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  giftReinforcement: GiftReinforcement[];

  @Column(() => Options)
  options: Options;
}
