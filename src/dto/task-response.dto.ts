export class TaskResponseDto {
  id: string;
  titulo: string;
  descripcion?: string;
  status: 'pendiente' | 'en_progreso' | 'completada';
  fechaCreacion: Date;
  fechaActualizacion: Date;
}

export class TaskListResponseDto {
  tasks: TaskResponseDto[];
  total: number;
  page?: number;
  pageSize?: number;
}

export class DeleteTaskResponseDto {
  message: string;
  deletedTaskId: string;
}
