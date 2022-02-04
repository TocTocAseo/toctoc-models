import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { User } from './user.model';
import { SystemCity } from './system-city.model';
import { SystemCityDistrict } from './system-city-district.model';
import { Order } from './order.model';
@Entity()
export class UserAddress {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 50,
  })
  typeStreet: string;

  @Column({
    length: 50,
  })
  neighborhood: string;

  @Column({
    length: 50,
    nullable: true,
  })
  name: string;

  @Column({
    length: 50,
  })
  typeHouse: string;

  @Column({
    length: 30,
  })
  street: string;

  @Column({
    length: 30,
  })
  streetNumber: string;

  @Column({
    length: 30,
  })
  interior: string;

  @Column({
    length: 30,
  })
  numberInterior: string;

  @Column({
    length: 200,
  })
  Indication: string;

  @Column({
    length: 120,
  })
  latitude: string;

  @Column({
    length: 120,
  })
  longitude: string;

  @ManyToOne(() => User, user => user.address, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  user: User;

  @ManyToOne(() => SystemCity, city => city.address, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  city: SystemCity;

  @ManyToOne(() => SystemCityDistrict, district => district.address, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  district: SystemCityDistrict;

  @ManyToOne(() => Order, item => item.address, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  orders: Order;

  @Column(() => Options)
  options: Options;
}
