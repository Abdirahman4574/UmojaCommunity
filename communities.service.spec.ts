import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(() => {
    service = new CommunitiesService();
  });

  it('creates and returns a community', () => {
    const created = service.create({
      name: 'Climate Action',
      description: 'Local climate initiatives',
      type: 'interest',
    });

    expect(created.id).toBeDefined();
    expect(created.name).toBe('Climate Action');
    expect(created.createdAt).toBeInstanceOf(Date);
  });

  it('lists communities and filters by name without case sensitivity', () => {
    service.create({
      name: 'Climate Action',
      description: 'Climate group',
      type: 'interest',
    });
    service.create({
      name: 'Youth Readers',
      description: 'Reading group',
      type: 'interest',
    });

    expect(service.findAll()).toHaveLength(2);
    expect(service.findAll('climate')).toHaveLength(1);
    expect(service.findAll('CLIMATE')[0].name).toBe('Climate Action');
  });

  it('throws NotFoundException when a community does not exist', () => {
    expect(() => service.findOne('missing-id')).toThrow(NotFoundException);
  });
});
