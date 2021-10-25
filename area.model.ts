import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  AfterLoad,
} from 'typeorm';

import { Options } from './options.model';
import { AreaDescriptionItem } from './area-description-item.model';
import { OrderPrimaryArea } from './order-primary-area.model';
import { OrderSecondaryArea } from './order-secondary-area.model';
import { PropertyServiceArea } from './property-service-area.model';
import { ServiceTypeArea } from './service-type-area.model';
@Entity()
export class Area {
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
    length: 200,
    nullable: true,
  })
  aditionalText: string;

  @Column({
    length: 5,
    default: 'no',
  })
  aditionalArea: string;

  @Column({
    length: 250,
  })
  photoUrl: string;

  @Column({
    length: 250,
  })
  icon: string;

  @Column({
    nullable: true,
    type: 'double',
    precision: 10,
    scale: 2,
    default: 0,
  })
  value: number;

  @Column({
    default: 0,
  })
  quantity: number;

  @OneToMany(
    () => AreaDescriptionItem,
    areaDescriptionItem => areaDescriptionItem.area,
    {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    }
  )
  areaDescriptionItem: AreaDescriptionItem[];

  @OneToMany(() => OrderSecondaryArea, secondaryArea => secondaryArea.area, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  secondaryArea: OrderSecondaryArea[];

  @OneToMany(() => OrderPrimaryArea, primaryArea => primaryArea.area, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  primaryArea: OrderPrimaryArea[];

  @OneToMany(() => PropertyServiceArea, item => item.area, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  propertyServiceArea: PropertyServiceArea[];

  @OneToMany(() => ServiceTypeArea, item => item.area, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  serviceTypeAreas: ServiceTypeArea[];

  @Column(() => Options)
  options: Options;

  @AfterLoad()
  setPhotoUrl() {
    this.photoUrl = `${process.env.AWS_BUCKET}/${process.env.AWS_AREAS}/${this.photoUrl}`;
    this.icon = `${process.env.AWS_BUCKET}/${process.env.AWS_AREAS}/${this.icon}`;
  }
}
