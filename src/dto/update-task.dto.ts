import { IsString, IsOptional, MaxLength, IsIn } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateTaskDto {
  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'El título no puede exceder 100 caracteres' })
  @Transform(({ value }) => value?.trim())
  titulo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'La descripción no puede exceder 500 caracteres' })
  @Transform(({ value }) => value?.trim())
  descripcion?: string;

  @IsOptional()
  @IsString()
  @IsIn(['pendiente', 'en_progreso', 'completada'], { 
    message: 'El status debe ser: pendiente, en_progreso o completada' 
  })
  status?: 'pendiente' | 'en_progreso' | 'completada';
}
