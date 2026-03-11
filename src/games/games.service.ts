import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Game } from './entities/game.entity';

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private readonly gameRepository: Repository<Game>,
  ) {}

  async create(data: Partial<Game>): Promise<Game> {
    const game = this.gameRepository.create(data);
    return await this.gameRepository.save(game);
  }

  async findAll(): Promise<Game[]> {
    return await this.gameRepository.find({ relations: ['createdBy', 'sessions'] });
  }

  async findOne(id: number): Promise<Game> {
    const game = await this.gameRepository.findOne({ 
        where: { id }, 
        relations: ['createdBy', 'sessions', 'comments'] 
    });
    if (!game) throw new NotFoundException(`Juego con ID ${id} no encontrado`);
    return game;
  }

  async update(id: number, data: Partial<Game>): Promise<Game> {
    await this.findOne(id);
    await this.gameRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const game = await this.findOne(id);
    await this.gameRepository.remove(game);
  }
}