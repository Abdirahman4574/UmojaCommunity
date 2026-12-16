import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.interface';
import { CreateCommunityDto } from './dto/create-community.dto';

@Injectable()
export class CommunitiesService {
  // Intentionally in-memory for Week 1. Replacing this with a repository
  // in a later week should not require changes to the controller.
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) {
      return [...this.communities];
    }

    const normalizedSearch = search.trim().toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(normalizedSearch),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);

    if (!community) {
      throw new NotFoundException(`Community with ID "${id}" was not found`);
    }

    return community;
  }

  create(createCommunityDto: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: createCommunityDto.name,
      description: createCommunityDto.description,
      type: createCommunityDto.type,
      createdAt: new Date(),
    };

    this.communities.push(community);
    return community;
  }
}
