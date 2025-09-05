import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions, Like } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskQueryDto } from './dto/task-query.dto';
import { TaskResponseDto, TaskListResponseDto, DeleteTaskResponseDto } from './dto/task-response.dto';
import { TaskGateway } from './gateway/task.gateway';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
    private taskGateway: TaskGateway,
  ) {}

  // Obtener todas las tareas con paginación y filtros
  async getAllTasks(queryDto: TaskQueryDto): Promise<TaskListResponseDto> {
    try {
      const { page, pageSize, status, search, sortBy, sortOrder } = queryDto;
      
      const options: FindManyOptions<Task> = {};

      // Configurar ordenamiento
      const orderField = sortBy || 'fechaCreacion';
      const orderDirection = (sortOrder?.toUpperCase() as 'ASC' | 'DESC') || 'DESC';
      options.order = { [orderField]: orderDirection } as any;

      // Construir condiciones WHERE
      const whereConditions: any = {};

      // Aplicar filtro por status si se proporciona
      if (status) {
        whereConditions.status = status;
      }

      // Aplicar búsqueda por texto si se proporciona
      if (search) {
        whereConditions.titulo = Like(`%${search}%`);
      }

      if (Object.keys(whereConditions).length > 0) {
        options.where = whereConditions;
      }

      // Aplicar paginación
      if (page && pageSize) {
        options.skip = (page - 1) * pageSize;
        options.take = pageSize;
      }

      const [tasks, total] = await this.taskRepository.findAndCount(options);
      
      this.logger.log(`Obtenidas ${tasks.length} tareas de ${total} total`);
      
      return {
        tasks: tasks.map(task => this.mapToResponseDto(task)),
        total,
        page: page || 1,
        pageSize: pageSize || 10
      };
    } catch (error) {
      this.logger.error('Error al obtener tareas:', error);
      throw error;
    }
  }

  // Buscar una tarea por ID
  async getTaskById(id: string): Promise<TaskResponseDto> {
    try {
      const task = await this.taskRepository.findOne({ where: { id } });
      if (!task) {
        this.logger.warn(`Tarea con ID ${id} no encontrada`);
        throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
      }
      
      this.logger.log(`Tarea ${id} obtenida exitosamente`);
      return this.mapToResponseDto(task);
    } catch (error) {
      this.logger.error(`Error al obtener tarea ${id}:`, error);
      throw error;
    }
  }

  // Crear nueva tarea
  async createTask(createTaskDto: CreateTaskDto): Promise<TaskResponseDto> {
    try {
      const newTask = this.taskRepository.create({
        titulo: createTaskDto.titulo,
        descripcion: createTaskDto.descripcion,
        status: 'pendiente' // Estado inicial
      });

      const savedTask = await this.taskRepository.save(newTask);
      
      // Emitir evento WebSocket para nueva tarea
      this.taskGateway.emitNewTask(savedTask);
      
      this.logger.log(`Tarea creada exitosamente: ${savedTask.id}`);
      return this.mapToResponseDto(savedTask);
    } catch (error) {
      this.logger.error('Error al crear tarea:', error);
      throw error;
    }
  }

  // Actualizar tarea existente
  async updateTask(id: string, updateTaskDto: UpdateTaskDto): Promise<TaskResponseDto> {
    try {
      const task = await this.taskRepository.findOne({ where: { id } });
      if (!task) {
        this.logger.warn(`Tarea con ID ${id} no encontrada para actualizar`);
        throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
      }

      // Actualizar solo los campos proporcionados
      Object.assign(task, updateTaskDto);

      const updatedTask = await this.taskRepository.save(task);
      
      // Emitir evento WebSocket para tarea actualizada
      this.taskGateway.emitTaskUpdated(updatedTask);
      
      this.logger.log(`Tarea ${id} actualizada exitosamente`);
      return this.mapToResponseDto(updatedTask);
    } catch (error) {
      this.logger.error(`Error al actualizar tarea ${id}:`, error);
      throw error;
    }
  }

  async deleteTask(id: string): Promise<DeleteTaskResponseDto> {
    try {
      const task = await this.taskRepository.findOne({ where: { id } });
      if (!task) {
        this.logger.warn(`Tarea con ID ${id} no encontrada para eliminar`);
        throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
      }

      await this.taskRepository.remove(task);
      
      // Emitir evento WebSocket para tarea eliminada
      this.taskGateway.emitTaskDeleted(id);
      
      this.logger.log(`Tarea ${id} eliminada exitosamente`);
      return { 
        message: `Tarea con ID ${id} eliminada exitosamente`,
        deletedTaskId: id
      };
    } catch (error) {
      this.logger.error(`Error al eliminar tarea ${id}:`, error);
      throw error;
    }
  }

  private mapToResponseDto(task: Task): TaskResponseDto {
    return {
      id: task.id,
      titulo: task.titulo,
      descripcion: task.descripcion,
      status: task.status,
      fechaCreacion: task.fechaCreacion,
      fechaActualizacion: task.fechaActualizacion
    };
  }
}
