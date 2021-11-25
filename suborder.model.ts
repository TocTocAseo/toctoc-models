import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Status } from '../enums/status.enum';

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

  @Column({
    type: 'date',
  })
  date: Date;

  @Column({
    nullable: true,
    type: 'double',
    precision: 10,
    scale: 2,
    default: 0,
  })
  totalperday: number;

  @Column({
    default: 0,
  })
  rateService: number;

  @Column({
    default: 0,
  })
  rateProfessional: number;

  @Column({
    default: 0,
  })
  rateUser: number;

  @Column({
    length: 3,
    default: 'no',
  })
  statusRateService: string;

  @Column({
    length: 3,
    default: 'no',
  })
  statusRateUser: string;

  @Column({
    length: 3,
    default: 'no',
  })
  statusRateProfessional: string;

  @Column({
    length: 10,
    default: 'pending',
  })
  subOrderStatus: string;

  @Column({
    length: 150,
    nullable: true,
  })
  professionalComment: string;

  @ManyToOne(() => Order, item => item.suborders, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  order: Order;

  @ManyToOne(() => SuborderStatus, item => item.suborder, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  suborderStatus: SuborderStatus;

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
}
