import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { updateDocumentMeta } from '@/src/lib/seo';
import { storyService } from '@/src/services/storyService';
import { useAppStore } from '@/src/store/useAppStore';
import { JournalStory } from '@/src/types';
import { OptimizedImage } from '@/src/components/OptimizedImage';

export function StoriesPage() {
  const { language } = useAppStore();
  const [stories, setStories] = useState<JournalStory[]>([]);

  useEffect(() => {
    updateDocumentMeta({
      title: 'Artisan Stories & Journal',
      description: 'Field notes from Bangladeshi jute farms, weaving guilds, and mindful homes.',
    });
    storyService.listStories().then(setStories);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16">
      <header className="max-w-2xl mb-12 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
          Field Notes & Stories
        </p>
        <h1 className="font-serif text-4xl text-primary">From the Riverbanks & Looms</h1>
        <p className="text-base text-on-surface-variant leading-relaxed">
          Stories of how Bangladeshi jute is grown, retted, spun, and woven into daily objects meant to stay with you.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stories.map((story) => (
          <Link
            key={story.id}
            to={`/stories/${story.slug}`}
            className="group bg-crisp-white border border-subtle-border rounded-lg overflow-hidden flex flex-col hover:shadow-[0_12px_32px_-8px_rgba(121,88,61,0.08)] transition-all"
          >
            <div className="aspect-[16/10] bg-surface-container overflow-hidden">
              <OptimizedImage
                src={story.coverImage}
                alt={story.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-secondary mb-2">
                  <span className="font-semibold uppercase tracking-wider">{story.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-outline">{story.readTime}</span>
                </div>
                <h2 className="font-serif text-2xl text-primary group-hover:text-secondary transition-colors leading-snug mb-2">
                  {language === 'bn' ? story.titleBn : story.title}
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">{story.excerpt}</p>
              </div>
              <p className="text-xs text-outline pt-3 border-t border-subtle-border">
                By {story.author} · {story.publishedAt}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
