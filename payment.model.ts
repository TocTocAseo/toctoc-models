import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Order } from './order.model';
import { User } from './user.model';
@Entity()
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToMany(() => Order, item => item.payment, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order[];

  @ManyToOne(() => User, item => item.payments, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  user: User;

  @Column(() => Options)
  options: Options;
}
