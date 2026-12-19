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
  name?: string
  email?: string
  reason?: string
  submitted_at?: string
}

const Email = ({ name, email, reason, submitted_at }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{`Website support request from ${name || 'Unknown'}`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>APPROACH</Text>
        <Heading style={heading}>Website support request</Heading>
        <Text style={intro}>A visitor submitted the support form on approach.live.</Text>
        <Hr style={hr} />
        <Section>
          <Text style={row}><span style={rowLabel}>Name: </span><span style={rowValue}>{name || '—'}</span></Text>
          <Text style={row}><span style={rowLabel}>Email: </span><span style={rowValue}>{email || '—'}</span></Text>
          <Text style={row}><span style={rowLabel}>Submitted: </span><span style={rowValue}>{submitted_at || '—'}</span></Text>
          <Text style={reasonLabel}>Reason</Text>
          <Text style={reasonText}>{reason || '—'}</Text>
        </Section>
        <Hr style={hr} />
        <Text style={footer}>Approach, website support notification</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Props) => `Website support request from ${data?.name || 'Unknown'}`,
  displayName: 'Website support request notification',
  to: 'info@approach.live',
  previewData: {
    name: 'Jordan Ellis',
    email: 'jordan@example.com',
    reason: 'I need help with my Approach account.',
    submitted_at: 'Dec 11, 2026, 09:06 UTC',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Helvetica, Arial, sans-serif' }
const container = { padding: '32px 28px', maxWidth: '560px' }
const eyebrow = { fontSize: '11px', letterSpacing: '3px', color: '#7c8391', margin: '0 0 8px' }
const heading = { fontSize: '24px', color: '#111318', margin: '0 0 8px' }
const intro = { fontSize: '15px', color: '#4b5361', margin: '0' }
const hr = { borderColor: '#e6e8ec', margin: '20px 0' }
const row = { fontSize: '14px', margin: '0 0 10px', color: '#111318' }
const rowLabel = { color: '#7c8391' }
const rowValue = { fontWeight: 600 as const }
const reasonLabel = { fontSize: '14px', color: '#7c8391', margin: '20px 0 8px' }
const reasonText = { fontSize: '14px', color: '#111318', lineHeight: '1.6', whiteSpace: 'pre-wrap' as const, margin: '0' }
const footer = { fontSize: '12px', color: '#9aa1ad', margin: '0' }
