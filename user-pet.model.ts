import {
  AfterLoad,
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Status } from '../enums/status.enum';
import { Pet } from './pet.model';
import { User } from './user.model';

@Entity()
export class UserPet {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, item => item.userPets, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  user: User;

  @ManyToOne(() => Pet, item => item.userPets, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  pet: Pet;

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
