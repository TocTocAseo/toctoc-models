import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
//import { BaseToken } from '../../api/interfaces/base-token.interface';
import { Platform } from '../enums/platform.enum';
import { Options } from './options.model';
import { UserProfessional } from './user-professional.model';

@Entity()
export class UserProfessionalToken {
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

  @ManyToOne(() => UserProfessional, UserProfessional => UserProfessional.tokens, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  UserProfessional: UserProfessional;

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
