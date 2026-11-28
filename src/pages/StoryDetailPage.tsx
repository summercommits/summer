import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { updateDocumentMeta } from '@/src/lib/seo';
import { storyService } from '@/src/services/storyService';
import { useAppStore } from '@/src/store/useAppStore';
import { JournalStory } from '@/src/types';
import { OptimizedImage } from '@/src/components/OptimizedImage';
import { EmptyState } from '@/src/components/EmptyState';

export function StoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useAppStore();
  const [story, setStory] = useState<JournalStory | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    storyService.getStoryBySlug(slug).then((found) => {
      setStory(found ?? null);
      if (found) {
        updateDocumentMeta({
          title: found.title,
          description: found.excerpt,
          ogType: 'article',
        });
      }
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return <div className="max-w-3xl mx-auto px-4 py-16 text-center text-sm text-outline">Loading story...</div>;
  }

  if (!story) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <EmptyState
          title="Story not found"
          description="This field note could not be found."
          actionLabel="Back to Stories"
          onAction={() => (window.location.href = '/stories')}
        />
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-8">
      <Link
        to="/stories"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary hover:text-primary"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>All Stories</span>
      </Link>

      <header className="space-y-4">
        <div className="flex items-center gap-2 text-xs text-secondary font-semibold uppercase tracking-wider">
          <span>{story.category}</span>
          <span aria-hidden="true">·</span>
          <span className="text-outline font-normal">{story.readTime}</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl text-primary leading-tight">
          {language === 'bn' ? story.titleBn : story.title}
        </h1>
        <p className="text-sm text-outline">
          By {story.author} · {story.publishedAt}
        </p>
      </header>

      <div className="aspect-[16/10] rounded-lg overflow-hidden border border-subtle-border">
        <OptimizedImage
          src={story.coverImage}
          alt={story.title}
          priority
          className="w-full h-full object-cover"
        />
      </div>

      <div className="space-y-5 text-base sm:text-lg text-charcoal-text leading-relaxed">
        {story.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="pt-8 border-t border-subtle-border flex items-center justify-between">
        <Link
          to="/shop"
          className="px-6 py-3 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-wider rounded transition-colors"
        >
          Explore Handcrafted Pieces
        </Link>
        <Link to="/stories" className="text-xs font-semibold text-primary underline underline-offset-4">
          More Stories
        </Link>
      </div>
    </article>
  );
}
