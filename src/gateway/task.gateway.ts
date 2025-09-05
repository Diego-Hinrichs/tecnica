import { 
  WebSocketGateway, 
  WebSocketServer, 
  OnGatewayConnection, 
  OnGatewayDisconnect
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import { Task } from '../entities/task.entity';

@WebSocketGateway({
  cors: {
    origin: "*",
    credentials: true,
  },
  namespace: '/tasks'
})
export class TaskGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;
  
  private readonly logger = new Logger(TaskGateway.name);
  private connectedClients = new Map<string, Socket>();

  // Manejar nueva conexión de cliente
  handleConnection(client: Socket) {
    this.connectedClients.set(client.id, client);
    this.logger.log(`Cliente conectado: ${client.id}. Total clientes: ${this.connectedClients.size}`);
    
    // Enviar información de conexión exitosa
    client.emit('connected', { 
      clientId: client.id, 
      message: 'Conectado exitosamente al servidor de tareas' 
    });
  }

  // Manejar desconexión de cliente
  handleDisconnect(client: Socket) {
    this.connectedClients.delete(client.id);
    this.logger.log(`Cliente desconectado: ${client.id}. Total clientes: ${this.connectedClients.size}`);
  }

  // Notificar cuando se crea una nueva tarea
  emitNewTask(task: Task) {
    try {
      this.server.emit('taskCreated', {
        event: 'taskCreated',
        data: task,
        timestamp: new Date().toISOString()
      });
      this.logger.log(`Evento taskCreated emitido para tarea: ${task.id}`);
    } catch (error) {
      this.logger.error('Error al emitir evento taskCreated:', error);
    }
  }

  // Notificar cuando se actualiza una tarea
  emitTaskUpdated(task: Task) {
    try {
      this.server.emit('taskUpdated', {
        event: 'taskUpdated',
        data: {
          id: task.id,
          titulo: task.titulo,
          descripcion: task.descripcion,
          status: task.status,
          fechaActualizacion: task.fechaActualizacion
        },
        timestamp: new Date().toISOString()
      });
      this.logger.log(`Evento taskUpdated emitido para tarea: ${task.id}`);
    } catch (error) {
      this.logger.error('Error al emitir evento taskUpdated:', error);
    }
  }

  emitTaskDeleted(taskId: string) {
    try {
      this.server.emit('taskDeleted', {
        event: 'taskDeleted',
        data: { id: taskId },
        timestamp: new Date().toISOString()
      });
      this.logger.log(`Evento taskDeleted emitido para tarea: ${taskId}`);
    } catch (error) {
      this.logger.error('Error al emitir evento taskDeleted:', error);
    }
  }

}
