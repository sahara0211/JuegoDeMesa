import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Game } from './entities/game.entity';
import { Session } from './entities/session.entity';
import { Participant } from './entities/participant.entity';
import { Comment } from './entities/comment.entity';
import { GamesService } from './games.service';
import { GamesController } from './games.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Game, Session, Participant, Comment])],
  controllers: [GamesController],
  providers: [GamesService],
})
export class GamesModule {}