import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [CommunitiesService],
    }).compile();

    controller = module.get<CommunitiesController>(CommunitiesController);
  });

  it('returns an array of communities', () => {
    expect(controller.findAll()).toEqual([]);
  });

  it('creates a community and can retrieve it by id', () => {
    const created = controller.create({
      name: 'Tech Learners',
      description: 'People learning technology',
      type: 'interest',
    });

    expect(controller.findOne(created.id)).toEqual(created);
  });
});
