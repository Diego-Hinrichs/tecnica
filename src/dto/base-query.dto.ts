import { IsOptional, IsString, IsInt, Min, Max } from 'class-validator';
import { Type, Transform } from 'class-transformer';

export class BaseQueryDto {
  // Paginación
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Page debe ser un número entero' })
  @Min(1, { message: 'Page debe ser mayor a 0' })
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'PageSize debe ser un número entero' })
  @Min(1, { message: 'PageSize debe ser mayor a 0' })
  @Max(100, { message: 'PageSize no puede ser mayor a 100' })
  pageSize?: number = 10;

  // Ordenamiento
  @IsOptional()
  @IsString()
  sortBy?: string = 'fechaCreacion';

  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.toLowerCase())
  sortOrder?: 'asc' | 'desc' = 'desc';
}
