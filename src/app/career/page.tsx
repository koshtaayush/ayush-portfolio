import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import CareerTimeline from '@/components/CareerTimeline'
import { Footer } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'Career — Ayush Koshta',
  description: 'Employment history and career progression of Ayush Koshta, Staff Frontend Engineer.',
}

export default function CareerPage() {
  return (
    <>
      <Nav />
      <div className="career-page">
        <div className="sec-eye">Employment history</div>
        <h1 className="career-hed">How I got <em>here.</em></h1>
        <p className="career-sub">
          A decade of building — from product teams to platform architecture.
        </p>
        <hr className="career-rule" />
        <CareerTimeline />
      </div>
      <Footer />
    </>
  )
}
