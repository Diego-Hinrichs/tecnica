import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Param, 
  Body, 
  HttpCode, 
  HttpStatus,
  Query,
  ValidationPipe,
  ParseUUIDPipe,
  Logger
} from '@nestjs/common';
import { AppService } from './app.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskQueryDto } from './dto/task-query.dto';
import { TaskResponseDto, TaskListResponseDto, DeleteTaskResponseDto } from './dto/task-response.dto';

@Controller('tasks')
export class AppController {
  private readonly logger = new Logger(AppController.name);

  constructor(private readonly appService: AppService) {}

  // Obtener todas las tareas con paginación y filtros opcionales
  @Get()
  async getAllTasks(
    @Query() queryDto: TaskQueryDto
  ): Promise<TaskListResponseDto> {
    this.logger.log(`GET /tasks - page: ${queryDto.page}, pageSize: ${queryDto.pageSize}, status: ${queryDto.status}`);
    return await this.appService.getAllTasks(queryDto);
  }

  // Obtener una tarea específica por ID
  @Get(':id')
  async getTaskById(
    @Param('id', ParseUUIDPipe) id: string
  ): Promise<TaskResponseDto> {
    this.logger.log(`GET /tasks/${id}`);
    return await this.appService.getTaskById(id);
  }

  // Crear una nueva tarea
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createTask(
    @Body(ValidationPipe) createTaskDto: CreateTaskDto
  ): Promise<TaskResponseDto> {
    this.logger.log(`POST /tasks - titulo: ${createTaskDto.titulo}`);
    return await this.appService.createTask(createTaskDto);
  }

  // Actualizar una tarea existente
  @Put(':id')
  async updateTask(
    @Param('id', ParseUUIDPipe) id: string, 
    @Body(ValidationPipe) updateTaskDto: UpdateTaskDto
  ): Promise<TaskResponseDto> {
    this.logger.log(`PUT /tasks/${id}`);
    return await this.appService.updateTask(id, updateTaskDto);
  }

  // Eliminar una tarea
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteTask(
    @Param('id', ParseUUIDPipe) id: string
  ): Promise<DeleteTaskResponseDto> {
    this.logger.log(`DELETE /tasks/${id}`);
    return await this.appService.deleteTask(id);
  }
}
