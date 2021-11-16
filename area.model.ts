import {
  Column,
  Entity,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  AfterLoad,
} from 'typeorm';

import { Options } from './options.model';
import { PropertyServiceArea } from './property-service-area.model';
import { SubOrderArea } from './suborder-area.model';
import { AreaSection } from './area-section.model';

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
    default: 'no',
    length: 3,
  })
  quantity: string;

  @Column()
  hours: number;

  @OneToMany(() => SubOrderArea, item => item.area, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  primaryArea: SubOrderArea[];

  @OneToMany(() => PropertyServiceArea, item => item.area, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  propertyServiceArea: PropertyServiceArea[];

  @OneToMany(() => AreaSection, item => item.area, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  areaSections: AreaSection[];

  @Column(() => Options)
  options: Options;

  @AfterLoad()
  setPhotoUrl() {
    this.photoUrl = `${process.env.AWS_BUCKET}/${process.env.AWS_AREAS}/${this.photoUrl}`;
    this.icon = `${process.env.AWS_BUCKET}/${process.env.AWS_AREAS}/${this.icon}`;
  }
}
