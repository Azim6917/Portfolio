export const person = {
  name: 'Azim Sarwad',
  email: 'sarwadazim786@gmail.com',
  github: 'https://github.com/Azim6917',
  linkedin: 'https://www.linkedin.com/in/azimsarwad',
  site: 'https://azim-sarwad-portfolio.vercel.app',
}

export const projects = [
  {
    slug: 'aws-three-tier-architecture',
    name: 'Three-tier app on AWS',
    title: ['Three-tier app', 'on AWS.'],
    category: 'Cloud engineering',
    description: 'A web application across two Availability Zones in Mumbai. I stopped one web server to see what would happen. The app stayed online.',
    stack: ['EC2', 'VPC', 'Application Load Balancer', 'RDS MySQL'],
    repository: 'https://github.com/Azim6917/aws-three-tier-architecture',
    summary: 'I built a three-tier web application in the AWS Mumbai region. My goal was to keep application logic and data off the public internet, then test whether a single web server could fail without taking the site down.',
    focus: 'How a request reaches the database',
    tools: [
      ['Infrastructure', 'AWS Console, VPC, EC2, RDS MySQL'],
      ['Networking', 'Subnets, route tables, security groups, NAT gateway'],
      ['Web & application', 'nginx, Node.js, Application Load Balancer'],
      ['Reliability', 'Target groups, health checks, failover testing'],
    ],
    notes: [
      ['Six subnets, three boundaries', 'I split one VPC across two Availability Zones. Each zone has a public web subnet, a private application subnet and a private database subnet. Security groups restrict inbound traffic at each tier to the tier immediately before it.', 'Inspect the VPC and route tables', 'README.md#network'],
      ['Following one request', 'A browser reaches the Application Load Balancer. It picks a healthy nginx instance from two EC2 web servers. The web tier forwards the request to the private Node.js tier, where two more EC2 instances run the application. Only the application tier needs to reach MySQL.', 'See the security groups', 'README.md#security-groups'],
      ['Private instances still need updates', 'I used a NAT gateway to let instances in private subnets make outbound internet requests. That lets them fetch software updates without exposing a public endpoint on each instance. I kept the RDS database private as well.', 'View the infrastructure screenshots', 'README.md#database-and-servers'],
      ['What the test proved', 'I stopped web-a and checked the target group. It listed web-a as unused and web-b as healthy. The app still loaded through the same load balancer. That result covers a web-server failure. The database still runs in a single Availability Zone. My next reliability test would use Multi-AZ RDS and measure how the app reconnects during a database failover.', 'View the browser and failover tests', 'README.md#testing'],
    ],
  },
  {
    slug: 'brainnex',
    name: 'BrainNex',
    title: ['BrainNex', 'Study with AI.'],
    category: 'Full-stack development',
    description: 'An AI study app that turns a topic into a conversation, a practice quiz, and a record of what a learner should work on next.',
    stack: ['React', 'Express', 'Firebase', 'Claude'],
    demo: 'https://www.brainnex.app/',
    art: 'brainnex',
    alt: 'Blue ink engraving of an open book and floating flashcards',
    summary: 'BrainNex is a study platform where learners can ask an AI tutor for help, practice with a quiz and see which topics to revisit. I built the React app and Express API that connect those steps, along with live rooms for studying together.',
    workflow: [
      ['Ask', 'Why does a fraction get smaller?', 'A learner asks why one eighth is smaller than one fourth. Nex, the AI tutor, uses the learner’s grade, subject and recent messages to tailor the explanation. The learner can follow up without repeating the question.'],
      ['Practice', 'Try a quiz on fractions', 'The learner chooses a topic and difficulty. Claude generates multiple-choice questions, answer choices and explanations. The quiz gives the learner a chance to apply the idea and see why an answer works.'],
      ['Review', 'Choose the next topic', 'After the quiz, the learner can check their score and history. BrainNex looks for patterns across attempts so the learner can decide whether to practice comparing fractions again or move on.'],
    ],
    focus: 'From a question to a study plan',
    tools: [
      ['Interface', 'React, Vite, Tailwind CSS, React Router'],
      ['API & AI', 'Node.js, Express, Axios, Anthropic SDK, Claude'],
      ['Identity & data', 'Firebase Authentication, Firebase Admin SDK, Firestore'],
      ['Live collaboration', 'Socket.IO, shared whiteboard events'],
      ['Deployment', 'Vercel, Render'],
    ],
    notes: [
      ['Giving the tutor context', 'I send Claude the subject, grade and up to eight recent messages through Express. That gives the tutor enough context to answer follow-up questions without resending the entire conversation. The server checks the learner’s Firebase token before calling the model.'],
      ['Turning a response into a quiz', 'The React quiz needs individual questions, choices, a correct answer and an explanation. I asked Claude for structured JSON, then parsed the result in the API so the interface can present one question at a time and explain each answer.'],
      ['Using results across sessions', 'I store quiz results against the learner’s profile in Firestore. The progress API exposes quiz history and subject-level progress. A separate analysis step looks at up to 20 quiz records for weak topics, and the app can recommend a difficulty for the next quiz.'],
      ['Studying together', 'I used Socket.IO rooms to keep a group’s whiteboard strokes, messages and quiz events together. When a participant draws, the server forwards the stroke to the other people in that room. The same connection updates the participant list when someone joins.'],
    ],
  },
  {
    slug: 'gearup',
    name: 'GearUp',
    title: ['GearUp', 'Automotive e‑commerce.'],
    category: 'Full-stack development',
    description: 'A MERN marketplace for automotive products. Buyers can search and filter a catalog, while sellers can list products and manage stock.',
    stack: ['React', 'Redux', 'Express', 'MongoDB'],
    demo: 'https://gearup-in.vercel.app/',
    art: 'gearup',
    alt: 'Blue ink engraving of an automotive wheel alongside shipping boxes',
    summary: 'GearUp is my BCA final-year project, an automotive marketplace for buyers and sellers. I built the React storefront and Express APIs for finding parts, placing orders and managing listings. The live demo starts at sign-in.',
    workflow: [
      ['Browse', 'Find a part', 'A buyer can narrow the catalog by category, search for a product and open its detail page to compare the manufacturer, price and available quantity.'],
      ['Order', 'Take the cart to checkout', 'The checkout screen reads the buyer’s cart from Redux. The buyer chooses a delivery address and submits the order. The order history keeps the item, quantity and price together.'],
      ['Manage', 'See the seller’s side', 'Sellers have a separate workspace for adding and removing listings, checking available quantities and reviewing orders for their products.'],
    ],
    focus: 'One catalog, two ways to use it',
    tools: [
      ['Storefront', 'React, React Router, Material UI'],
      ['Client state', 'Redux Toolkit, React Redux, Axios'],
      ['API', 'Node.js, Express, REST'],
      ['Data modeling', 'MongoDB, Mongoose'],
    ],
    notes: [
      ['Separating buyer and seller tasks', 'A buyer wants to compare products and check out. A seller needs to publish listings and follow incoming orders. I gave each role its own routes in React Router, with dedicated screens for product details, order lists and account actions.'],
      ['Keeping the cart across pages', 'I split the Redux store into cart and search slices. The checkout page reads the current cart through a selector, so it can display the same products the buyer chose while browsing. Axios sends the order information to the Express API.'],
      ['Connecting a part to its seller', 'I modeled products in Mongoose with a seller ID, category, manufacturer, image URL, price and available quantity. The same record supplies the buyer’s product page and links a listing back to the seller who manages it.'],
      ['Keeping a record of the purchase', 'The order document holds both buyer and seller identifiers alongside the product name, quantity, price, total and delivery details. I used separate queries for each role’s order list and sorted both by newest first.'],
    ],
  },
]

export const credentials = [
  {
    id: 'practitioner',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Nov 2025',
    description: 'This certification covers core AWS services, cloud pricing and the shared responsibility model. In my three-tier lab, I used EC2 for compute, a VPC to separate the tiers and RDS for the database.',
    url: 'https://www.credly.com/badges/ac7c02bf-6697-4f60-a1ea-c06cb1e93a6d/',
  },
  {
    id: 'restart',
    title: 'AWS re/Start Graduate',
    issuer: 'Amazon Web Services',
    date: 'Oct 2025',
    description: 'In hands-on labs, I worked with Linux, networking, Python and core AWS services. I learned to trace a request through a network and check where routing or access rules might block it.',
    url: 'https://www.credly.com/badges/4045a63c-5570-4a4c-871d-eaf7d9c5bdb6/',
  },
  {
    id: 'upgrad',
    title: 'Full Stack Development',
    issuer: 'upGrad Campus',
    date: 'Dec 2023',
    description: 'I learned how a web interface, an API and a database work together. I put those skills into practice in GearUp, where a buyer’s cart in React becomes an order saved in MongoDB through an Express API.',
    url: 'https://certificate.givemycertificate.com/c/f65c5360-8ec4-407b-bc88-cf5ea2415a0c',
  },
]

export const resumes = [
  ['Technical Support', 'Amazon troubleshooting and operations', 'technical-support'],
  ['Cloud Support', 'AWS service troubleshooting, Linux and networking', 'cloud-support'],
  ['Cloud Engineer / DevOps', 'AWS architecture, deployments and reliability', 'cloud-engineer-devops'],
]

export const projectPath = (project) => '/projects/' + project.slug
