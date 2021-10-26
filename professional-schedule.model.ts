import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { Order } from './order.model';
import { Professional } from './professional.model';

@Entity()
export class ProfessionalSchedule {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  day: number;

  @Column({
    default: 0,
  })
  hourInit: number;

  @Column({
    default: 0,
  })
  hourEnd: number;

  @ManyToOne(() => Professional, professional => professional.schedule, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  professional: Professional;

  @ManyToOne(() => Order, item => item.schedule, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @Column(() => Options)
  options: Options;
}
