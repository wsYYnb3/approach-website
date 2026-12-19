import * as React from 'npm:react@18.3.1'
import { template as newInvestorLead } from './new-investor-lead.tsx'
import { template as websiteSupportRequest } from './website-support-request.tsx'

export interface TemplateEntry {
  // deno-lint-ignore no-explicit-any
  component: React.ComponentType<any>
  // deno-lint-ignore no-explicit-any
  subject: string | ((data: any) => string)
  displayName?: string
  // deno-lint-ignore no-explicit-any
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail */
  to?: string
}

export const TEMPLATES: Record<string, TemplateEntry> = {
  'new-investor-lead': newInvestorLead,
  'website-support-request': websiteSupportRequest,
}
