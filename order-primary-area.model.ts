import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { PropertyServiceType } from './property-service-type.model';
import { Area } from './area.model';
import { Order } from './order.model';

@Entity()
export class OrderPrimaryArea {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Order, item => item.orderPrimaryAreas, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @ManyToOne(() => Area, area => area.primaryArea, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  area: Area;

  @Column(() => Options)
  options: Options;
}
