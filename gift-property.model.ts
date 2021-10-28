import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Property } from './property.model';
import { OrderGift } from './order-gift.model';

import { Gift } from './gift.model';
@Entity()
export class GiftProperty {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  start: number;

  @Column()
  end: number;

  @ManyToOne(() => Gift, item => item.gift, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  giftProperties: Gift;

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

  @Column(() => Options)
  options: Options;
}
