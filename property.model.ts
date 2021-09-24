import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Options } from './options.model';
import { AreaDescriptionItem } from './area-description-item.model';
import { PropertyServiceType } from './property-service-type.model';
import { PropertyMachine } from './property-machine.model';
import { ServiceTypePrimaryArea } from './service-type-primary-area.model';
import { ServiceTypeSecondaryArea } from './service-type-secondary-area.model';
import { Gift } from './gift.model';
@Entity()
export class Property {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 50,
  })
  name: string;

  @Column({
    length: 400,
  })
  description: string;

  @Column({
    length: 250,
  })
  photoUrl: string;

  @Column({
    default: false,
  })
  hasMachine: boolean;

  @OneToMany(
    () => PropertyServiceType,
    propertyServiceType => propertyServiceType.property,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  propertyServiceType: PropertyServiceType[];

  @OneToMany(
    () => PropertyMachine,
    propertyMachine => propertyMachine.property,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  propertyMachine: PropertyMachine[];

  @OneToMany(() => Gift, gift => gift.property)
  gifts: Gift[];

  @Column(() => Options)
  options: Options;
}
