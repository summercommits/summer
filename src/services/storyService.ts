import { ARTISANS } from '@/src/data/artisans';
import { STORIES } from '@/src/data/stories';
import { ArtisanProfile, JournalStory } from '@/src/types';

export const storyService = {
  async listArtisans(): Promise<ArtisanProfile[]> {
    return ARTISANS;
  },

  async listStories(): Promise<JournalStory[]> {
    return STORIES;
  },

  async getStoryBySlug(slug: string): Promise<JournalStory | undefined> {
    return STORIES.find((s) => s.slug === slug);
  },
};
