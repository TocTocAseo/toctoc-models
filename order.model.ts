import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { PaymentStatus } from '../enums/payment-status.enum';
import { Machine } from './machine.model';
import { Options } from './options.model';
import { Payment } from './payment.model';
import { Professional } from './professional.model';
import { Property } from './property.model';
import { ServiceType } from './service-type.model';
import { UserAddress } from './user-address.model';
import { User } from './user.model';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 50,
  })
  comments: string;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.Pending,
  })
  paymentStatus: PaymentStatus;

  @ManyToOne(() => Professional, professional => professional.orders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  professional: Professional;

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

  @ManyToOne(() => ServiceType, item => item.orders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  service: ServiceType;

  @ManyToOne(() => Property, item => item.orders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  property: Property;

  @ManyToOne(() => Machine, item => item.orders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  machine: Machine;

  @ManyToOne(() => Payment, item => item.order, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  payment: Payment;

  @Column(() => Options)
  options: Options;
}
