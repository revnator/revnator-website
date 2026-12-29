import { notFound } from 'next/navigation'

// v1 industry pages. The only industry, agencies, is now the "for-agencies"
// page at /for/agencies (Pages collection), which takes precedence over this route.
export default function LegacyIndustryPage(): never {
  notFound()
}
