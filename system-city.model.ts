import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Options } from './options.model';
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
}
