// People authorised to represent the association.
export const leadership = [
  {
    name: 'Max Lucas Gobo',
    initials: 'MG',
    roles: ['President', 'Information Security Lead'],
    title: 'Predsjednik udruge',
  },
  {
    name: 'Noa Hrvat',
    initials: 'NH',
    roles: ['Vice President'],
    title: 'Podpredsjednik udruge',
  },
  {
    name: 'Adrian Franković',
    initials: 'AF',
    roles: ['Secretary'],
    title: 'Tajnik udruge',
  },
] as const;

// People who help run the association but don't represent it.
export const team = [
  {
    name: 'Tonka Baša',
    initials: 'TB',
    roles: ['PR Manager'],
    title: 'Voditeljica odnosa s javnošću',
  },
  {
    name: 'Karlo Babić',
    initials: 'KB',
    roles: ['Data Protection Officer'],
    title: 'Službenik za zaštitu podataka',
  },
] as const;

export type Person = (typeof leadership)[number] | (typeof team)[number];
