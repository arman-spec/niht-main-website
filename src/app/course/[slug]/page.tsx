// app/course/[slug]/page.tsx
import CourseBanner from '@/components/courses/courseBanner';
import { courses } from '@/app/data/courses';
import React from 'react';
import OurAlumni from '@/components/OurAlumni';
import PlacementPartnersSection from '@/components/PlacementPartners';
import OurCourse from '@/components/courses/ourCourse';
import { notFound } from 'next/navigation';
import FAQSection from '@/components/FAQSection';
import { NihtCelebration } from '@/components/NihtCelebration';
import SocialProofSection from '@/components/SocialProofSection';
import Journey from '@/components/Journey/journey';
import CourseSection from '@/components/ui/courseCard/coursedcard';
import WhyChooseNIHT from '@/components/chooseUs/whyChooseNIHT';


interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export default function CoursePage({ params }: PageProps) {
  const slug = params.slug; // ✅ no async, no await

  const course = courses.find((c) => c.slug === slug);

  if (!course) {
    return notFound();
  }

  return (
    <div className="overflow-hidden">
      <CourseBanner slug={slug} />
      <OurCourse course={course} />
      <Journey />
      <SocialProofSection />
      <OurAlumni />
      <PlacementPartnersSection />
     <CourseSection />
     <WhyChooseNIHT />
      
      {/* <GalleryZoomParallax /> */}
      <NihtCelebration />
      <FAQSection />
    </div>
  );
}
