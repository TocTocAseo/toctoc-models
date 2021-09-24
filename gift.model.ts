import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { GiftMachine } from './gift-machine.model';
import { GiftReinforcement } from './gift-reinforcement.model';
import { GiftDiscount } from './gift-discount.model';
import { UserServiceGift } from './user-service-gift.model';
import { PropertyServiceType } from './property-service-type.model';
import { Property } from './property.model';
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

  @OneToMany(
    () => GiftReinforcement,
    giftReinforcement => giftReinforcement.gift,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  giftReinforcement: GiftReinforcement[];

  @OneToMany(() => GiftDiscount, giftDiscount => giftDiscount.gift, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  giftDiscount: GiftDiscount[];

  @OneToMany(() => UserServiceGift, userServiceGift => userServiceGift.gift, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  userServiceGift: UserServiceGift[];

  @ManyToOne(() => Property, property => property.gifts, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  property: Property;

  @Column(() => Options)
  options: Options;
}
