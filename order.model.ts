import {
  AfterLoad,
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { OrderType } from '../enums/order-type.enum';
import { PaymentStatus } from '../enums/payment-status.enum';
import { Status } from '../enums/status.enum';
import { Coupon } from './coupon.model';
import { Machine } from './machine.model';
import { OrderExtra } from './order-extra.model';
import { OrderGateway } from './order-gateway.model';
import { OrderGift } from './order-gift.model';
import { OrderImage } from './order-image.model';
import { OrderStatus } from './order-status.model';
import { Professional } from './professional.model';
import { PropertyServiceType } from './property-service-type.model';
import { Suborder } from './suborder.model';
import { UserAddress } from './user-address.model';
import { User } from './user.model';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 200,
  })
  comments: string;

  @Column({
    nullable: true,
    type: 'double',
    precision: 10,
    scale: 2,
    default: 0,
  })
  tip: number;

  @Column({
    nullable: true,
    type: 'double',
    precision: 10,
    scale: 2,
    default: 0,
  })
  total: number;

  @Column({
    nullable: true,
    type: 'double',
    precision: 10,
    scale: 2,
    default: 0,
  })
  discount: number;

  @Column({
    nullable: true,
    type: 'double',
    precision: 10,
    scale: 2,
    default: 0,
  })
  couponValue: number;

  @Column({
    nullable: true,
    type: 'double',
    default: 0,
  })
  meters: number;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.Pending,
  })
  paymentStatus: PaymentStatus;

  @Column({
    type: 'enum',
    enum: OrderType,
    default: OrderType.General,
  })
  type: OrderType;

  paymentLink: string;

  @Column({
    type: 'enum',
    enum: ['backoffice', 'app'],
    default: 'app',
  })
  platform: string;

  @ManyToOne(() => Professional, professional => professional.orders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  professional: Professional;

  @ManyToOne(() => OrderStatus, item => item.order, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  orderStatus: OrderStatus;

  @ManyToOne(() => User, item => item.orders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  user: User;

  @ManyToOne(() => UserAddress, item => item.orders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  address: UserAddress;

  @ManyToOne(() => Machine, item => item.orders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  machine: Machine;

  @ManyToOne(() => Coupon, item => item.orders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  coupon: Coupon;

  @OneToMany(() => Suborder, item => item.order, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  suborders: Suborder[];

  @OneToMany(() => OrderExtra, item => item.order, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  orderExtras: OrderExtra[];

  @ManyToOne(() => PropertyServiceType, item => item.order, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  propertyServiceTypes: PropertyServiceType;

  @OneToMany(() => OrderGift, item => item.order, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  gifts: OrderGift[];

  @OneToMany(() => OrderImage, item => item.order, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  images: OrderImage[];

  @OneToMany(() => OrderGateway, item => item.order, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  orderGateway: OrderGateway[];

  @Column({
    type: 'enum',
    enum: Status,
    default: Status.Active,
  })
  status: Status;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @AfterLoad()
  setParams() {
    let userFullname = 'toctoc';
    let address = 'no definida';
    if (this.address) {
      address = '';
      address += this.address.neighborhood;
      address += ` ${this.address.typeStreet}`;
      address += ` ${this.address.street}`;
      address += ` ${this.address.streetNumber}`;
      address += ` ${this.address.interior}`;
      address += ` ${this.address.numberInterior}`;
    }

    if (this.user) {
      userFullname = this.user.fullname;
    }

    this.paymentLink = `${process.env.URL_API_USER}/payment/${this.id}/${
      this.total
    }/${encodeURIComponent(userFullname)}/${encodeURIComponent(address)}`;
  }
}
