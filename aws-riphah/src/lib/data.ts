import type { Event, Speaker, TeamMember, BlogPost, GalleryImage, Partner, Stat, FAQ } from "./types";

export const COMMUNITY_LINKS = {
  meetup: "https://www.meetup.com/aws-cloud-club-at-riphah-international-university/",
  linkedin: "https://www.linkedin.com/company/awsclubriphah/",
  instagram: "https://www.instagram.com/awsclubriphah/",
  youtube: "https://www.youtube.com/@awscloudclubriphah",
  whatsapp: "https://chat.whatsapp.com/F2WblI3SJrEFQ8wyWqAvcB",
} as const;

export const STATS: Stat[] = [
  { label: "Community Members", value: "2,000+", icon: "Users", description: "Students across Pakistan" },
  { label: "Events Organized", value: "20+", icon: "Calendar", description: "Workshops, bootcamps & meetups" },
  { label: "Total Attendees", value: "1,500+", icon: "UserCheck", description: "Across all events" },
  { label: "Industry Speakers", value: "30+", icon: "Mic", description: "Expert practitioners" },
];

export const FAQS: FAQ[] = [
  {
    question: "Who can join AWS Student Builder Group Riphah?",
    answer:
      "Any student at Riphah International University or other Pakistani universities interested in cloud computing, AWS, DevOps, or AI is welcome to join. No prior experience required.",
  },
  {
    question: "Is membership free?",
    answer:
      "Yes! Joining our community is completely free. Most of our events and workshops are also free or heavily subsidized for students.",
  },
  {
    question: "Do I need prior AWS knowledge to join?",
    answer:
      "Absolutely not. We cater to all levels — from complete beginners to advanced cloud practitioners. Our events are designed to help you grow at your own pace.",
  },
  {
    question: "How do I stay updated about upcoming events?",
    answer:
      "Join our WhatsApp community, follow us on LinkedIn and Instagram, and sign up to our newsletter to get the latest updates on events, workshops, and opportunities.",
  },
  {
    question: "Can I speak at an event?",
    answer:
      "Yes! We're always looking for passionate speakers and mentors. Reach out to us through the contact page or our social media channels.",
  },
  {
    question: "Are there opportunities to get AWS certified?",
    answer:
      "We regularly organize AWS certification bootcamps, study groups, and provide resources to help members prepare for AWS certifications.",
  },
  {
    question: "How can companies partner with or sponsor the community?",
    answer:
      "We welcome partnerships with companies looking to engage with top student talent. Contact us through our website or email to discuss sponsorship and collaboration opportunities.",
  },
];

export const EVENTS: Event[] = [
  {
    id: "1",
    title: "AWS Cloud Fundamentals Workshop",
    description:
      "A hands-on workshop covering the core AWS services — EC2, S3, Lambda, and RDS. Perfect for beginners starting their cloud journey.",
    date: "2026-07-15",
    time: "10:00 AM",
    location: "Riphah International University, Lahore",
    type: "workshop",
    status: "upcoming",
    meetupLink: COMMUNITY_LINKS.meetup,
    registrationLink: COMMUNITY_LINKS.meetup,
    tags: ["AWS", "Cloud", "Beginners", "EC2", "S3"],
    slug: "aws-cloud-fundamentals-workshop",
    speakers: ["Awaiz Ali"],
  },
  {
    id: "2",
    title: "DevOps on AWS Bootcamp",
    description:
      "A two-day intensive bootcamp covering CI/CD pipelines, Docker, Kubernetes on AWS, and modern DevOps practices.",
    date: "2026-08-10",
    time: "9:00 AM",
    location: "Riphah International University, Lahore",
    type: "bootcamp",
    status: "upcoming",
    attendees: 120,
    registrationLink: COMMUNITY_LINKS.meetup,
    tags: ["DevOps", "CI/CD", "Docker", "Kubernetes"],
    slug: "devops-aws-bootcamp",
  },
  {
    id: "3",
    title: "AWS Community Day Lahore 2025",
    description:
      "Our flagship community day event bringing together AWS enthusiasts from across Pakistan. Featuring 10+ sessions, networking, and AWS swag.",
    date: "2025-11-20",
    time: "9:00 AM",
    location: "Riphah International University, Lahore",
    type: "community-day",
    status: "past",
    attendees: 400,
    tags: ["Community Day", "Networking", "AWS", "Pakistan"],
    slug: "aws-community-day-lahore-2025",
  },
  {
    id: "4",
    title: "Serverless Architecture with AWS Lambda",
    description:
      "Deep dive into serverless computing with AWS Lambda, API Gateway, DynamoDB, and event-driven architecture patterns.",
    date: "2025-10-05",
    time: "2:00 PM",
    location: "Online + Riphah Campus",
    type: "workshop",
    status: "past",
    attendees: 230,
    tags: ["Serverless", "Lambda", "API Gateway"],
    slug: "serverless-aws-lambda",
  },
  {
    id: "5",
    title: "AWS Certification Study Jam",
    description:
      "A focused study session to help students prepare for AWS Cloud Practitioner and Solutions Architect exams with mock tests and expert guidance.",
    date: "2025-09-12",
    time: "11:00 AM",
    location: "Riphah International University, Lahore",
    type: "workshop",
    status: "past",
    attendees: 180,
    tags: ["Certification", "Cloud Practitioner", "Solutions Architect"],
    slug: "aws-certification-study-jam",
  },
  {
    id: "6",
    title: "AI & Machine Learning on AWS",
    description:
      "Explore AWS AI/ML services including SageMaker, Rekognition, Comprehend, and Bedrock. Build intelligent applications on the cloud.",
    date: "2026-09-20",
    time: "10:00 AM",
    location: "Riphah International University, Lahore",
    type: "meetup",
    status: "upcoming",
    registrationLink: COMMUNITY_LINKS.meetup,
    tags: ["AI", "Machine Learning", "SageMaker", "Bedrock"],
    slug: "ai-ml-aws",
  },
];

export const SPEAKERS: Speaker[] = [
  {
    id: "1",
    name: "Mubashar Ghazi",
    title: "Founder & Regional Lead",
    company: "AWS Communities Lahore",
    bio: "Founder of AWS Student Builder Group Riphah and Regional Lead for AWS Communities in Lahore. Passionate about building the next generation of cloud practitioners in Pakistan.",
    topics: ["Cloud Architecture", "Community Building", "AWS Leadership"],
    featured: true,
  },
  {
    id: "2",
    name: "Awaiz Ali",
    title: "Lead",
    company: "AWS Student Builder Group Riphah",
    bio: "Current Lead of AWS Student Builder Group Riphah, driving technical workshops and community growth across Riphah University.",
    topics: ["AWS Fundamentals", "DevOps", "Cloud Native"],
    featured: true,
  },
  {
    id: "3",
    name: "Nayoung",
    title: "AWS Program Manager",
    company: "Amazon Web Services",
    bio: "AWS Program Team member supporting student builder communities across the APAC region.",
    topics: ["AWS Programs", "Community Strategy"],
    featured: true,
  },
  {
    id: "4",
    name: "Lisa",
    title: "AWS Program Manager",
    company: "Amazon Web Services",
    bio: "AWS Program Team member dedicated to growing student cloud communities globally.",
    topics: ["AWS Education", "Student Programs"],
    featured: false,
  },
  {
    id: "5",
    name: "Sofia",
    title: "AWS Program Manager",
    company: "Amazon Web Services",
    bio: "Supporting the growth of AWS student communities with resources, guidance, and mentorship.",
    topics: ["Cloud Education", "AWS Certification"],
    featured: false,
  },
  {
    id: "6",
    name: "Shafraz",
    title: "AWS Program Manager",
    company: "Amazon Web Services",
    bio: "AWS Program Team member focused on developer education and community engagement.",
    topics: ["Developer Relations", "AWS Events"],
    featured: false,
  },
];

export const TEAM: TeamMember[] = [
  {
    id: "1",
    name: "Mubashar Ghazi",
    role: "Founder & Regional Lead, AWS Communities Lahore",
    bio: "Founded AWS Student Builder Group Riphah in May 2025, making it the first AWS student-focused community in Lahore. Leads community strategy, events, and partnerships.",
    type: "founder",
  },
  {
    id: "2",
    name: "Awaiz Ali",
    role: "Lead, AWS Student Builder Group Riphah",
    bio: "Current lead responsible for day-to-day community operations, technical workshops, and member engagement.",
    type: "lead",
  },
  {
    id: "10",
    name: "Sumra Shahzadi",
    role: "Girls Wing Lead, AWS Student Builder Group Riphah",
    bio: "Leading the Girls Wing to empower women in cloud computing and technology, creating an inclusive space for female students to build AWS skills and grow their careers.",
    type: "girls-wing-lead",
  },
  {
    id: "3",
    name: "Nayoung",
    role: "AWS Program Team Advisor",
    bio: "AWS Program Team member providing strategic guidance and support to the community.",
    type: "advisor",
  },
  {
    id: "4",
    name: "Lisa",
    role: "AWS Program Team Advisor",
    bio: "AWS Program Team member supporting community growth and student engagement.",
    type: "advisor",
  },
  {
    id: "5",
    name: "Sofia",
    role: "AWS Program Team Advisor",
    bio: "AWS Program Team member focused on certification resources and educational content.",
    type: "advisor",
  },
  {
    id: "6",
    name: "Shafraz",
    role: "AWS Program Team Advisor",
    bio: "AWS Program Team member supporting developer communities and technical programs.",
    type: "advisor",
  },
  {
    id: "7",
    name: "Dr. Sheheryar Malik",
    role: "Faculty Advisor",
    bio: "Faculty support providing academic guidance and institutional backing for the community.",
    type: "faculty",
  },
  {
    id: "8",
    name: "Hassan Sattar",
    role: "Faculty Support",
    bio: "Faculty member supporting community activities and academic integration.",
    type: "faculty",
  },
  {
    id: "9",
    name: "Sameer Sohail",
    role: "Faculty Support",
    bio: "Faculty member contributing to the community's educational mission.",
    type: "faculty",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Getting Started with AWS: A Student's Complete Guide",
    slug: "getting-started-aws-student-guide",
    excerpt:
      "Everything you need to know as a student to start your AWS cloud journey — from free tier accounts to your first deployment.",
    content: "",
    author: "Awaiz Ali",
    publishedAt: "2025-12-01",
    category: "aws",
    tags: ["AWS", "Beginners", "Students", "Cloud"],
    readTime: 8,
  },
  {
    id: "2",
    title: "How I Got AWS Cloud Practitioner Certified in 30 Days",
    slug: "aws-cloud-practitioner-30-days",
    excerpt:
      "A practical study plan and tips from a Riphah student who passed the AWS Cloud Practitioner exam in just one month.",
    content: "",
    author: "Community Member",
    publishedAt: "2025-11-15",
    category: "certification",
    tags: ["Certification", "Cloud Practitioner", "Study Plan"],
    readTime: 6,
  },
  {
    id: "3",
    title: "Serverless vs Containers: What Should You Learn First?",
    slug: "serverless-vs-containers",
    excerpt:
      "A comparison of serverless and container-based architectures on AWS to help students decide where to focus their learning.",
    content: "",
    author: "Mubashar Ghazi",
    publishedAt: "2025-10-20",
    category: "cloud-computing",
    tags: ["Serverless", "Containers", "Architecture", "AWS Lambda", "ECS"],
    readTime: 7,
  },
  {
    id: "4",
    title: "Building Your First CI/CD Pipeline with AWS CodePipeline",
    slug: "first-cicd-pipeline-aws-codepipeline",
    excerpt:
      "A step-by-step tutorial for students to build their first automated deployment pipeline using AWS developer tools.",
    content: "",
    author: "Awaiz Ali",
    publishedAt: "2025-09-10",
    category: "devops",
    tags: ["DevOps", "CI/CD", "CodePipeline", "CodeBuild"],
    readTime: 10,
  },
  {
    id: "5",
    title: "AWS Bedrock and the Future of AI for Pakistani Developers",
    slug: "aws-bedrock-ai-pakistan-developers",
    excerpt:
      "How Pakistani students and developers can leverage AWS Bedrock and generative AI services to build cutting-edge applications.",
    content: "",
    author: "Mubashar Ghazi",
    publishedAt: "2025-08-25",
    category: "ai",
    tags: ["AI", "Bedrock", "Generative AI", "Pakistan"],
    readTime: 9,
  },
  {
    id: "6",
    title: "How to Launch Your Cloud Career as a University Student",
    slug: "launch-cloud-career-university-student",
    excerpt:
      "Practical steps, certifications, projects, and community involvement that will help you land your first cloud job after graduation.",
    content: "",
    author: "Mubashar Ghazi",
    publishedAt: "2025-07-30",
    category: "career",
    tags: ["Career", "Students", "Cloud Jobs", "AWS Certifications"],
    readTime: 11,
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
    alt: "AWS Community Day Lahore 2025",
    eventName: "AWS Community Day Lahore 2025",
    category: "community-day",
    date: "2025-11-20",
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800",
    alt: "AWS Cloud Fundamentals Workshop",
    eventName: "AWS Cloud Fundamentals Workshop",
    category: "workshop",
    date: "2025-10-05",
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800",
    alt: "DevOps Bootcamp Session",
    eventName: "DevOps on AWS Bootcamp",
    category: "bootcamp",
    date: "2025-09-15",
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1528901166007-3784c7dd3653?w=800",
    alt: "Networking Session",
    eventName: "AWS Networking Evening",
    category: "networking",
    date: "2025-08-20",
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
    alt: "Certification Study Jam",
    eventName: "AWS Certification Study Jam",
    category: "certification",
    date: "2025-09-12",
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1582481725274-d63bdf929a90?w=800",
    alt: "Community Meetup",
    eventName: "Monthly Meetup",
    category: "meetup",
    date: "2025-07-10",
  },
];

export const PARTNERS: Partner[] = [
  { id: "1", name: "Amazon Web Services", logo: "/assets/partners/aws.svg", website: "https://aws.amazon.com", type: "industry" },
  { id: "2", name: "Riphah International University", logo: "/assets/partners/riphah.svg", website: "https://riphah.edu.pk", type: "university" },
  { id: "3", name: "AWS Community Pakistan", logo: "/assets/partners/aws-community.svg", type: "community" },
];
