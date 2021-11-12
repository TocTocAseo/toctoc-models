import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { Options } from './options.model';
import { AreaSection } from './area-section.model';
import { AreaDescriptionItem } from './area-description-item.model';
@Entity()
export class AreaSectionDescription {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => AreaSection, item => item.areaSectionDescription, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  areaSection: AreaSection;

  @ManyToOne(() => AreaDescriptionItem, item => item.items, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  item: AreaDescriptionItem;

  @Column(() => Options)
  options: Options;
}
