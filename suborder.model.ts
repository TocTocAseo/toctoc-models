import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { Order } from './order.model';
import { ProfessionalSchedule } from './professional-schedule.model';
import { SubOrderActivity } from './suborder-activity.model';
import { SubOrderArea } from './suborder-area.model';
import { SuborderStatus } from './suborder-status.model';
@Entity()
export class Suborder {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  startHour: number;

  @Column()
  endHour: number;

  @Column({})
  date: Date;

  @Column({
    nullable: true,
    type: 'double',
    precision: 10,
    scale: 2,
    default: 0,
  })
  totalperday: number;

  @Column()
  rateService: number;

  @Column()
  rateProfessional: number;

  @Column({
    length: 3,
    default: 'yes',
  })
  statusRateService: string;

  @Column({
    length: 3,
    default: 'yes',
  })
  statusRateProfessional: string;

  @ManyToOne(() => Order, item => item.suborders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @OneToMany(() => SuborderStatus, item => item.suborder, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  suborderStatuses: SuborderStatus[];

  @OneToMany(() => ProfessionalSchedule, item => item.subOrder, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  schedules: ProfessionalSchedule[];

  @OneToMany(() => SubOrderActivity, item => item.suborder, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activities: SubOrderActivity[];

  @OneToMany(() => SubOrderArea, item => item.suborder, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  areas: SubOrderArea[];

  @Column(() => Options)
  options: Options;
}
