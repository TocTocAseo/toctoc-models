import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  AfterLoad,
} from 'typeorm';

import { Options } from './options.model';
import { PropertyServiceType } from './property-service-type.model';
import { PropertyMachine } from './property-machine.model';
import { GiftProperty } from './gift-property.model';
import { ActivityProperty } from './activity-property.model';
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

  @Column({
    length: 10,
    default: 'general',
  })
  type: string;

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

  @OneToMany(() => ActivityProperty, item => item.property, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  activityProperties: ActivityProperty[];

  @OneToMany(() => GiftProperty, gift => gift.property)
  gifts: GiftProperty[];

  @Column(() => Options)
  options: Options;

  @AfterLoad()
  setPhotoUrl() {
    this.photoUrl = `${process.env.AWS_BUCKET}/${process.env.AWS_PROPERTY}/${this.photoUrl}`;
  }
}
