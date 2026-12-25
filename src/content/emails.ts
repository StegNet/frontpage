// Ready-made emails, shared by the contact and about pages.
export const emailTemplates = {
  membership: {
    subject: 'Membership enquiry',
    body: 'Hi StegNet,\n\nI would like to know more about membership.\n\nName:\nAbout me:\n\n',
  },
  collaboration: {
    subject: 'Collaboration proposal',
    body: 'Hi StegNet,\n\nI would like to propose a collaboration.\n\nOrganisation:\nIdea in brief:\n\n',
  },
  security: {
    subject: 'Security report',
    body: 'Hi StegNet,\n\nI would like to report a potential security issue.\n\nAffected URL / system:\nDescription:\nSteps to reproduce:\nImpact:\n\n',
  },
  official: {
    subject: 'Administrative enquiry',
    body: 'Hi StegNet,\n\n',
  },
  // Sent to the DPO (org.dpo.email), not the general address.
  dataProtection: {
    subject: 'Personal data request',
    body: 'Hi,\n\nI am writing about my personal data.\n\nWhat I would like (e.g. a copy, a correction, deletion):\nHow to reach me:\n\n',
  },
} as const;
