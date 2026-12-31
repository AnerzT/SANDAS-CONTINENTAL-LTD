// TODO: replace with real founder content

export const founder = {
  status: "provisional",
  name: null as string | null,
  title: null as string | null,
  portraitImage: null as string | null,
  portraitImageAlt: null as string | null,
  heroVideo: null as string | null,
  shortBio:
    "Provisional editorial placeholder: the founder's story will be shared here once verified information is available.",
  longBio:
    "Provisional editorial placeholder: this space is reserved for a verified account of the founder's background, perspective and relationship to Sandas Continental. No biography, qualifications or achievements have been supplied.",
  quote:
    "Provisional editorial placeholder: a verified founder quotation will appear here.",
  quoteAttribution: null as string | null,
  journey: [
    {
      date: null as string | null,
      title: "Provisional: the journey",
      description:
        "A verified account of the founder's journey and its milestones is yet to be supplied.",
      status: "provisional",
    },
  ],
  principles: [
    {
      title: "Provisional: guiding principles",
      description:
        "The founder's own principles and perspective are yet to be confirmed.",
      status: "provisional",
    },
  ],
  socialLinks: [] as { label: string; url: string }[],
  pressMentions: [] as { title: string; publication: string; url: string }[],
  inHisOwnWords: [
    {
      title: "Provisional: in his own words",
      text: "A verified first-person contribution has not yet been supplied.",
      status: "provisional",
    },
  ],
} as const;
