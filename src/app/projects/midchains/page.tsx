'use client';

import CaseStudyStory from '@/components/case-study/CaseStudyStory';
import { midchainsStory } from '@/constants/caseStudyStories';

export default function MidChainsProjectPage() {
  return <CaseStudyStory story={midchainsStory} />;
}
