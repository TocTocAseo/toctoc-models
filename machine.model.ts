import {
  AfterLoad,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { ServiceRentMachine } from './service-rent-machine.model';
import { MachineDescriptionItem } from './machine-description-item.model';
import { PropertyMachine } from './property-machine.model';
import { Order } from './order.model';
@Entity()
export class Machine {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 150,
  })
  name: string;

  @Column({
    length: 400,
  })
  description: string;

  @Column({
    length: 200,
    nullable: true,
  })
  aditionalText: string;

  @Column({
    nullable: false,
    type: 'double',
    precision: 10,
    scale: 2,
  })
  price: number;

  @Column()
  photoUrl: string;

  @OneToMany(
    () => ServiceRentMachine,
    serviceRentMachine => serviceRentMachine.machine,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  serviceRentMachine: ServiceRentMachine[];

  @OneToMany(
    () => MachineDescriptionItem,
    machineDescriptionItem => machineDescriptionItem.machine,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  machineDescriptionItem: MachineDescriptionItem[];

  @OneToMany(
    () => PropertyMachine,
    propertyMachine => propertyMachine.property,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  propertyMachine: PropertyMachine[];

  @OneToMany(() => Order, item => item.machine, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  orders: Order[];

  @Column(() => Options)
  options: Options;

  // @AfterLoad()
  // setPhotoUrl() {
  //   this.photoUrl = `${process.env.AWS_BUCKET}/${process.env.AWS_SYSTEM}/${this.photoUrl}`;
  // }
}
