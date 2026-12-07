// src/tasks/dto/create-task.dto.ts
import {
  IsDateString, IsIn, IsOptional, IsString, MaxLength, MinLength,
} from 'class-validator';
import type { Priority } from '../entities/task.entity.js';

export class CreateTaskDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsOptional()
  @IsIn(['low', 'medium', 'high'])
  priority?: Priority;
}