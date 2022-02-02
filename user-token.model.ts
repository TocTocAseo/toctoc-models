import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseToken } from '../../api/interfaces/base-token.interface';
import { Platform } from '../enums/platform.enum';
import { Options } from './options.model';
import { User } from './user.model';

@Entity()
export class UserToken implements BaseToken {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  pushToken: string;

  @Column({ nullable: true })
  authToken: string;

  @Column({
    length: 50,
    default: '1.0.0',
    nullable: true,
  })
  version: string;

  @ManyToOne(() => User, user => user.tokens, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: true,
  })
  user: User;

  @Column({
    type: 'enum',
    enum: Platform,
    default: Platform.UserAndroid,
  })
  platform: Platform;

  @Column({ nullable: true })
  lastUsed: Date;

  @Column(() => Options)
  options: Options;
}
