import {
  Entity,
  Column,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.model';
import { Options } from './options.model';
import { Coupon } from './coupon.model';

@Entity()
export class CouponUser {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Coupon, item => item.couponUsers)
  coupon!: Coupon;

  @ManyToOne(() => User, user => user.couponUsers, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  user!: User;

  @Column(() => Options)
  options: Options;
}
