import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
//import { BaseToken } from '../../api/interfaces/base-token.interface';
import { Platform } from '../enums/platform.enum';
import { Options } from './options.model';
import { Professional } from './professional.model';

@Entity()
export class ProfessionalToken {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  pushToken: string;

  @Column({ nullable: true })
  authToken: string;

  @Column({
    length: 50,
  })
  version: string;

  @ManyToOne(() => Professional, professional => professional.tokens, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  professional: Professional;

  @Column({
    type: 'enum',
    enum: Platform,
  })
  platform: Platform;

  @Column()
  lastUsed: Date;

  @Column(() => Options)
  options: Options;
}
