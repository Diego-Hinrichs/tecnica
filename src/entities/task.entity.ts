import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  titulo: string;

  @Column({ length: 500, nullable: true })
  descripcion?: string;

  @Column({ 
    type: 'varchar',
    length: 20,
    default: 'pendiente'
  })
  status: 'pendiente' | 'en_progreso' | 'completada';

  @CreateDateColumn()
  fechaCreacion: Date;

  @UpdateDateColumn()
  fechaActualizacion: Date;
}
