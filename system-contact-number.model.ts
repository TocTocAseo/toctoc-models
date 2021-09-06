import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Options } from './options.model';
import { SystemCountry } from './system-country.model';

@Entity()
export class SystemContactNumber {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 150,
  })
  phoneNumber: string;

  @Column(() => Options)
  options: Options;

  @ManyToOne(() => SystemCountry, country => country.phoneNumbers)
  country: SystemCountry;
}
