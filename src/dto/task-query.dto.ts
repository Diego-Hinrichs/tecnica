import { IsOptional, IsIn } from 'class-validator';
import { BaseQueryDto } from './base-query.dto';

export class TaskQueryDto extends BaseQueryDto {
  // Filtro específico para tareas
  @IsOptional()
  @IsIn(['pendiente', 'en_progreso', 'completada'], {
    message: 'Status debe ser: pendiente, en_progreso o completada'
  })
  status?: 'pendiente' | 'en_progreso' | 'completada';

  // Búsqueda por texto (para título o descripción)
  @IsOptional()
  search?: string;
}
