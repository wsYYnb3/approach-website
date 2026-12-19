import * as React from 'npm:react@18.3.1'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  full_name?: string
  email?: string
  phone?: string
  whatsapp?: string
  location?: string
  accredited?: string
  investment_amount?: string
  timeline?: string
  capital_ready?: string
  submitted_at?: string
}

const rows = (p: Props): Array<[string, string]> => [
  ['Name', p.full_name || '—'],
  ['Email', p.email || '—'],
  ['Phone', p.phone || '—'],
  ['WhatsApp', p.whatsapp || '—'],
  ['Location', p.location || '—'],
  ['Accredited / Net worth', p.accredited || '—'],
  ['Intended commitment', p.investment_amount || '—'],
  ['Timeline', p.timeline || '—'],
  ['Capital readiness', p.capital_ready || '—'],
  ['Submitted', p.submitted_at || '—'],
]

const Email = (p: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{`New investor lead: ${p.full_name || 'Unknown'}`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>APPROACH</Text>
        <Heading style={heading}>New investor lead</Heading>
        <Text style={intro}>
          A new investor submitted the access form on approach.live.
        </Text>
        <Hr style={hr} />
        <Section>
          {rows(p).map(([label, value]) => (
            <Text key={label} style={row}>
              <span style={rowLabel}>{label}: </span>
              <span style={rowValue}>{value}</span>
            </Text>
          ))}
        </Section>
        <Hr style={hr} />
        <Text style={footer}>Approach, investor pipeline notification</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Props) => `New investor lead: ${data?.full_name || 'Unknown'}`,
  displayName: 'New investor lead notification',
  to: 'info@approach.live',
  previewData: {
    full_name: 'Jordan Ellis',
    email: 'jordan@example.com',
    phone: '+1 555 010 2233',
    whatsapp: '+1 555 010 2233',
    location: 'United States, New York',
    accredited: 'Yes, net worth over $1M',
    investment_amount: '$250,000+',
    timeline: 'Within 30 days',
    capital_ready: 'Liquid now',
    submitted_at: 'Aug 16, 2026, 11:40 UTC',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Helvetica, Arial, sans-serif' }
const container = { padding: '32px 28px', maxWidth: '560px' }
const eyebrow = {
  fontSize: '11px',
  letterSpacing: '3px',
  color: '#7c8391',
  margin: '0 0 8px',
}
const heading = { fontSize: '24px', color: '#111318', margin: '0 0 8px' }
const intro = { fontSize: '15px', color: '#4b5361', margin: '0' }
const hr = { borderColor: '#e6e8ec', margin: '20px 0' }
const row = { fontSize: '14px', margin: '0 0 10px', color: '#111318' }
const rowLabel = { color: '#7c8391' }
const rowValue = { fontWeight: 600 as const }
const footer = { fontSize: '12px', color: '#9aa1ad', margin: '0' }
