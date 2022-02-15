import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Options } from './options.model';
import { CouponType } from '../enums/coupon-type.enum';
import { CouponTypeUse } from '../enums/coupon-type-use.enum';
import { CouponUser } from './coupon-user.model';
import { Order } from './order.model';

@Entity()
export class Coupon {
  @PrimaryGeneratedColumn({
    comment: 'Código del cupon',
  })
  id: number;

  @Column({
    default: '',
    comment: 'Código del cupon',
  })
  code: string;

  @Column({
    type: 'enum',
    enum: CouponType,
    default: CouponType.Value,
  })
  discountType: CouponType;

  @Column({
    type: 'double',
    default: 0,
    comment: 'Valor del descuento',
  })
  discountValue: number;

  @Column({
    type: 'integer',
    default: 0,
  })
  uses: number;

  @Column({
    default: 0,
    comment: 'Máximo de usos permitidos',
  })
  maxQtyUses: number;

  @Column({
    type: 'enum',
    enum: CouponTypeUse,
    default: CouponTypeUse.Multiple,
  })
  typeUse: CouponTypeUse;

  @Column({
    type: 'date',
    nullable: false,
  })
  activationDate: Date;

  @Column({
    type: 'date',
    nullable: false,
  })
  finishDate: Date;

  @Column(() => Options)
  options: Options;

  @OneToMany(() => CouponUser, item => item.coupon)
  couponUsers!: CouponUser[];

  @OneToMany(() => Order, item => item.coupon)
  orders: Order;
}
