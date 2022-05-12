import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Options } from './options.model';
import { Professional } from './professional.model';
import { SystemCityDistrict } from './system-city-district.model';
import { SystemState } from './system-state.model';
import { UserAddress } from './user-address.model';
//import { UserAdminbo } from './user-adminbo.model';

@Entity()
export class SystemCity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 100,
  })
  name: string;

  @Column(() => Options)
  options: Options;

  @OneToMany(() => SystemCityDistrict, item => item.city)
  districts: SystemCityDistrict[];

  @ManyToOne(() => SystemState, state => state.cities, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  state: SystemState;

  @OneToMany(() => UserAddress, address => address.city, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  address: UserAddress[];

  @OneToMany(() => Professional, item => item.city, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  professional: Professional[];
}
