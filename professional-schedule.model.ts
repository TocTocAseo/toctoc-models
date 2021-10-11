import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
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

  @Column(() => Options)
  options: Options;
}
