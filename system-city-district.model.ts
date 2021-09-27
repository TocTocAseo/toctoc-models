import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Options } from './options.model';
import { SystemCity } from './system-city.model';
import { UserAddress } from './user-address.model';

@Entity()
export class SystemCityDistrict {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 150,
  })
  name: string;

  @Column(() => Options)
  options: Options;

  @OneToMany(() => UserAddress, item => item.district)
  address: UserAddress[];

  @ManyToOne(() => SystemCity, item => item.districts, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  city: SystemCity[];
}
