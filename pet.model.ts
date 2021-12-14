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
import { UserPet } from './user-pet.model';
import { User } from './user.model';

@Entity()
export class Pet {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 50,
  })
  name: string;

  @Column({ nullable: true })
  photoUrl: string;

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

  @OneToMany(() => UserPet, item => item.pet, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  userPets: UserPet[];

  @AfterLoad()
  setPhotoUrl() {
    this.photoUrl = `${process.env.AWS_BUCKET}/${process.env.AWS_USER}/${this.photoUrl}`;
  }
}
