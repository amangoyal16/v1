'use client';

import type { CaseStudyStory as Story } from '@/constants/caseStudyStories';
import HeroThemePanel from './HeroThemePanel';
import NextCaseStudy from './NextCaseStudy';
import StoryChapters from './StoryChapters';
import StoryHeader from './StoryHeader';

/** Visual, chapter-based case study page. Everything comes from `story`. */
export default function CaseStudyStory({ story }: { story: Story }) {
  const title = story.showClientName ? story.name : story.anonymousName;

  return (
    <div className="bg-white text-cs-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StoryHeader story={story} title={title} />
      </div>

      <div className="mx-auto mt-12 max-w-[1440px] px-2 sm:mt-16 sm:px-4 lg:px-6">
        <HeroThemePanel hero={story.hero} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StoryChapters chapters={story.chapters} />
        <NextCaseStudy next={story.next} contact={story.contact} />
      </div>
    </div>
  );
}
