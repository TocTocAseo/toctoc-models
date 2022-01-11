import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { Order } from './order.model';
import { Professional } from './professional.model';
import { Suborder } from './suborder.model';

@Entity()
export class ProfessionalSchedule {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  day: Date;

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

  /* columna dayNumber guarda el dia de la semana
  0 => domingo ... 6=>sabado */
  @Column({
    default: 0,
  })
  dayNumber: number;

  @Column(() => Options)
  options: Options;
}
