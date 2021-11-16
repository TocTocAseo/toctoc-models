import {
  AfterLoad,
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Order } from './order.model';

@Entity()
export class OrderImage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 300,
  })
  image: string;

  @ManyToOne(() => Order, item => item.gifts, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @Column(() => Options)
  options: Options;

  @AfterLoad()
  setPhotoUrl() {
    this.image = `${process.env.AWS_BUCKET}/${process.env.AWS_ORDERS}/${this.image}`;
  }
}
