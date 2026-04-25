const baseRecords = [
  {
    id: 'rec-101',
    date: '2026-04-23',
    tag: 'statement',
    politician: 'Aditi Sharma',
    location: 'Lucknow, Uttar Pradesh',
    topic: 'Public transport',
    source: 'Press conference',
    statement:
      'By Q4 we will publish a ward-wise dashboard of bus frequency and on-time performance.',
  },
  {
    id: 'rec-102',
    date: '2026-04-21',
    tag: 'vow',
    politician: 'Rohan Verma',
    location: 'Bhopal, Madhya Pradesh',
    topic: 'Water supply',
    source: 'Town hall meeting',
    statement:
      'I commit to 24x7 piped water pilots in three neighborhoods before monsoon ends.',
  },
  {
    id: 'rec-103',
    date: '2026-04-19',
    tag: 'pov',
    politician: 'Meera Khan',
    location: 'Jaipur, Rajasthan',
    topic: 'Education',
    source: 'Interview',
    statement:
      'School quality should be measured by learning outcomes, not just enrollment numbers.',
  },
  {
    id: 'rec-104',
    date: '2026-04-16',
    tag: 'statement',
    politician: 'Sanjay Patil',
    location: 'Pune, Maharashtra',
    topic: 'Air quality',
    source: 'Assembly briefing',
    statement:
      'A citywide low-emission zone policy draft will be open for public comments next month.',
  },
  {
    id: 'rec-105',
    date: '2026-04-12',
    tag: 'vow',
    politician: 'Priya Nair',
    location: 'Kochi, Kerala',
    topic: 'Healthcare',
    source: 'Campaign rally',
    statement:
      'Every primary health center will get telemedicine support and medicine stock alerts.',
  },
  {
    id: 'rec-106',
    date: '2026-04-10',
    tag: 'pov',
    politician: 'Arjun Das',
    location: 'Guwahati, Assam',
    topic: 'Employment',
    source: 'Policy podcast',
    statement:
      'Skill programs must be co-designed with industry or they risk becoming certificate factories.',
  },
  {
    id: 'rec-107',
    date: '2026-04-08',
    tag: 'statement',
    politician: 'Neha Kulkarni',
    location: 'Nagpur, Maharashtra',
    topic: 'Road safety',
    source: 'Civic press note',
    statement:
      'All high-risk intersections will receive camera-based violation tracking in the next phase.',
  },
  {
    id: 'rec-108',
    date: '2026-04-06',
    tag: 'vow',
    politician: 'Kabir Anand',
    location: 'Patna, Bihar',
    topic: 'Flood resilience',
    source: 'Public manifesto',
    statement:
      'Drain desilting updates will be published every fortnight during pre-monsoon months.',
  },
  {
    id: 'rec-109',
    date: '2026-04-04',
    tag: 'pov',
    politician: 'Sara Ali',
    location: 'Srinagar, Jammu and Kashmir',
    topic: 'Tourism',
    source: 'TV debate',
    statement:
      'Tourism growth should prioritize local homestay operators over large external chains.',
  },
  {
    id: 'rec-110',
    date: '2026-04-02',
    tag: 'statement',
    politician: 'Vikram Gill',
    location: 'Chandigarh',
    topic: 'Waste management',
    source: 'Municipal briefing',
    statement:
      'Ward-level segregation rates will be made public to improve neighborhood accountability.',
  },
  {
    id: 'rec-111',
    date: '2026-03-31',
    tag: 'vow',
    politician: 'Farah Siddiqui',
    location: 'Hyderabad, Telangana',
    topic: 'Women safety',
    source: 'Community outreach event',
    statement:
      'We will launch a one-stop crisis support desk in every district hospital.',
  },
  {
    id: 'rec-112',
    date: '2026-03-29',
    tag: 'pov',
    politician: 'Ishaan Rao',
    location: 'Mysuru, Karnataka',
    topic: 'Digital governance',
    source: 'Policy roundtable',
    statement:
      'Citizen services should be multilingual by default and accessible through low-data apps.',
  },
  {
    id: 'rec-113',
    date: '2026-03-26',
    tag: 'statement',
    politician: 'Tanvi Mehta',
    location: 'Ahmedabad, Gujarat',
    topic: 'Urban housing',
    source: 'Legislative speech',
    statement:
      'A transparent waiting list for affordable housing allotments will be released publicly.',
  },
  {
    id: 'rec-114',
    date: '2026-03-24',
    tag: 'vow',
    politician: 'Yash Thakur',
    location: 'Indore, Madhya Pradesh',
    topic: 'Public health',
    source: 'Campaign launch',
    statement:
      'Ward clinics will receive extended evening hours for working families within 100 days.',
  },
  {
    id: 'rec-115',
    date: '2026-03-22',
    tag: 'pov',
    politician: 'Rekha Menon',
    location: 'Thiruvananthapuram, Kerala',
    topic: 'Climate adaptation',
    source: 'Newspaper op-ed',
    statement:
      'Coastal planning must integrate climate risk projections into every new infrastructure decision.',
  },
  {
    id: 'rec-116',
    date: '2026-03-20',
    tag: 'statement',
    politician: 'Dev Kapoor',
    location: 'Delhi',
    topic: 'Air quality',
    source: 'Winter preparedness briefing',
    statement:
      'Real-time pollution alerts will trigger school and traffic advisories at neighborhood level.',
  },
  {
    id: 'rec-117',
    date: '2026-03-18',
    tag: 'vow',
    politician: 'Nisha Ghosh',
    location: 'Kolkata, West Bengal',
    topic: 'River cleanup',
    source: 'Citizen dialogue',
    statement:
      'Monthly progress reports for riverbank waste interception units will be publicly posted.',
  },
  {
    id: 'rec-118',
    date: '2026-03-16',
    tag: 'pov',
    politician: 'Ritwik Sen',
    location: 'Durgapur, West Bengal',
    topic: 'Jobs and MSME',
    source: 'Industry forum',
    statement:
      'Credit support works best when paired with market-linkage mentoring for small businesses.',
  },
  {
    id: 'rec-119',
    date: '2026-03-14',
    tag: 'statement',
    politician: 'Ananya Bose',
    location: 'Bhubaneswar, Odisha',
    topic: 'Disaster response',
    source: 'Emergency management review',
    statement:
      'Cyclone shelter audits will be geo-tagged and available as open data before storm season.',
  },
  {
    id: 'rec-120',
    date: '2026-03-12',
    tag: 'vow',
    politician: 'Harsh Vora',
    location: 'Surat, Gujarat',
    topic: 'Water logging',
    source: 'Ward meeting',
    statement:
      'A complaint-to-resolution SLA dashboard for water logging incidents will be launched citywide.',
  },
  {
    id: 'rec-121',
    date: '2026-03-10',
    tag: 'pov',
    politician: 'Lavanya Iyer',
    location: 'Chennai, Tamil Nadu',
    topic: 'Public transport',
    source: 'Urban mobility panel',
    statement:
      'Bus route redesign should be data-driven with open consultation before final approval.',
  },
  {
    id: 'rec-122',
    date: '2026-03-08',
    tag: 'statement',
    politician: 'Pranav Kulal',
    location: 'Mangaluru, Karnataka',
    topic: 'Fisheries',
    source: 'Harbor media briefing',
    statement:
      'Cold-chain subsidy distribution details will be published ward-wise for transparency.',
  },
  {
    id: 'rec-123',
    date: '2026-03-06',
    tag: 'vow',
    politician: 'Aarohi Batra',
    location: 'Shimla, Himachal Pradesh',
    topic: 'Tourist mobility',
    source: 'Roadshow speech',
    statement:
      'Seasonal shuttle services will be introduced to reduce peak-season traffic congestion.',
  },
  {
    id: 'rec-124',
    date: '2026-03-04',
    tag: 'statement',
    politician: 'Karan Malhotra',
    location: 'Noida, Uttar Pradesh',
    topic: 'Digital records',
    source: 'Civic tech summit',
    statement:
      'Land and property mutation status tracking will be available through a single public portal.',
  },
]

const sourceDirectory = {
  'Press conference': 'https://example.com/sources/press-conference',
  'Town hall meeting': 'https://example.com/sources/town-hall-meeting',
  Interview: 'https://example.com/sources/interview',
  'Assembly briefing': 'https://example.com/sources/assembly-briefing',
  'Campaign rally': 'https://example.com/sources/campaign-rally',
  'Policy podcast': 'https://example.com/sources/policy-podcast',
  'Civic press note': 'https://example.com/sources/civic-press-note',
  'Public manifesto': 'https://example.com/sources/public-manifesto',
  'TV debate': 'https://example.com/sources/tv-debate',
  'Municipal briefing': 'https://example.com/sources/municipal-briefing',
  'Community outreach event':
    'https://example.com/sources/community-outreach-event',
  'Policy roundtable': 'https://example.com/sources/policy-roundtable',
  'Legislative speech': 'https://example.com/sources/legislative-speech',
  'Campaign launch': 'https://example.com/sources/campaign-launch',
  'Newspaper op-ed': 'https://example.com/sources/newspaper-op-ed',
  'Winter preparedness briefing':
    'https://example.com/sources/winter-preparedness-briefing',
  'Citizen dialogue': 'https://example.com/sources/citizen-dialogue',
  'Industry forum': 'https://example.com/sources/industry-forum',
  'Emergency management review':
    'https://example.com/sources/emergency-management-review',
  'Ward meeting': 'https://example.com/sources/ward-meeting',
  'Urban mobility panel': 'https://example.com/sources/urban-mobility-panel',
  'Harbor media briefing': 'https://example.com/sources/harbor-media-briefing',
  'Roadshow speech': 'https://example.com/sources/roadshow-speech',
  'Civic tech summit': 'https://example.com/sources/civic-tech-summit',
}

const additionalSourcesById = {
  'rec-101': ['Interview', 'Policy roundtable'],
  'rec-105': ['Community outreach event'],
  'rec-110': ['Press conference'],
  'rec-116': ['TV debate', 'Legislative speech'],
  'rec-120': ['Public manifesto'],
}

export const records = baseRecords.map((record) => {
  const primarySource = {
    name: record.source,
    url: sourceDirectory[record.source] ?? 'https://example.com/sources/unknown',
  }

  const extraSourceNames = additionalSourcesById[record.id] ?? []
  const extraSources = extraSourceNames.map((sourceName) => ({
    name: sourceName,
    url: sourceDirectory[sourceName] ?? 'https://example.com/sources/unknown',
  }))

  return {
    ...record,
    sources: [primarySource, ...extraSources],
  }
})

export const recordTags = ['statement', 'vow', 'pov']
