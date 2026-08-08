export const initialVideos = [
  { id: 'v1', title: 'A Day Inside Bhati Fitness (Gym Tour)', format: 'Reel / Short', status: 'Posted', views: 2450, leads: 4, notes: 'Shows gym atmosphere & top equipment' },
  { id: 'v2', title: 'Member Transformation — Before & After', format: 'Reel', status: 'Filmed', views: 0, leads: 0, notes: 'Rahul (Amar Colony) - Lost 8kg' },
  { id: 'v3', title: 'Top 5 Mistakes People Make at the Gym', format: 'Reel / Tutorial', status: 'Scripted', views: 0, leads: 0, notes: 'Focus on bench press & squat form' },
  { id: 'v4', title: 'Is a Gym Membership Worth It in 2026?', format: 'Talking Head', status: 'Idea', views: 0, leads: 0, notes: 'Address price objections & value proposition' },
  { id: 'v5', title: '30-Day Fitness Challenge Announcement', format: 'Promo Reel', status: 'Posted', views: 1820, leads: 6, notes: 'Drives challenge signups' },
  { id: 'v6', title: 'Trainer Teaches Proper Deadlift Form', format: 'Educational', status: 'Scripted', views: 0, leads: 0, notes: 'Authority builder' },
  { id: 'v7', title: 'New Member First Day Reactions (Candid)', format: 'Fun / Vlog', status: 'Idea', views: 0, leads: 0, notes: 'Humanizes the gym experience' },
  { id: 'v8', title: 'Best Gym in Amar Colony (Testimonials)', format: 'Compilation', status: 'Idea', views: 0, leads: 0, notes: 'Great for local SEO' },
  { id: 'v9', title: 'Morning vs Evening Workout Debate', format: 'Carousel Reel', status: 'Idea', views: 0, leads: 0, notes: 'High engagement question' },
  { id: 'v10', title: 'FREE 1-Month Membership Creator Challenge', format: 'Viral Contest', status: 'Posted', views: 5320, leads: 14, notes: '#BhatiFitnessChallenge launch video!' }
];

export const initialPosts = [
  { id: 'p1', title: 'Motivation Quote: Mind Over Body', type: 'Single Image', status: 'Posted', engagement: '48 Likes, 6 Comments' },
  { id: 'p2', title: 'Member Spotlight: Amit Singh Progress', type: 'Photo Story', status: 'Posted', engagement: '92 Likes, 14 Comments' },
  { id: 'p3', title: 'Meet Our Head Trainer (Profile & Bio)', type: 'Carousel', status: 'Posted', engagement: '65 Likes, 9 Comments' },
  { id: 'p4', title: 'Showcase: Heavy Duty Dumbbell Rack & Benches', type: 'Gallery', status: 'Scheduled', engagement: '-' },
  { id: 'p5', title: 'Bring a Friend -> Get 10% OFF Offer Graphic', type: 'Promo Poster', status: 'Posted', engagement: '110 Likes, 22 DMs' },
  { id: 'p6', title: 'Gym Timings & Peak Hours Guide', type: 'Infographic', status: 'Scheduled', engagement: '-' },
  { id: 'p7', title: '5 Myths About Weight Loss Debunked', type: 'Educational Carousel', status: 'Idea', engagement: '-' },
  { id: 'p8', title: 'Transformation Tuesday: Week 4 Highlights', type: 'Photo Pair', status: 'Idea', engagement: '-' },
  { id: 'p9', title: 'Interactive Poll: What is your primary fitness goal?', type: 'Story / Feed Poll', status: 'Scheduled', engagement: '-' },
  { id: 'p10', title: 'Leave us a Google 5-Star Review & Win Shaker', type: 'CTA Post', status: 'Posted', engagement: '34 Reviews Gained' }
];

export const initialContestants = [
  { id: 'c1', name: 'Vikram Sharma', handle: '@vikram_fits', videoUrl: 'https://instagram.com/reel/example1', views: 4200, prizeEligible: '🥇 1st Place (1-Month Free)' },
  { id: 'c2', name: 'Pooja Verma', handle: '@pooja_lifters', videoUrl: 'https://instagram.com/reel/example2', views: 2850, prizeEligible: '🥈 2nd Place (Gym Merch Bundle)' },
  { id: 'c3', name: 'Karan Malhotra', handle: '@karan_beast', videoUrl: 'https://instagram.com/reel/example3', views: 1940, prizeEligible: '🥉 3rd Place (1-Week Free Pass)' },
  { id: 'c4', name: 'Siddharth Roy', handle: '@sid_physique', videoUrl: 'https://instagram.com/reel/example4', views: 1120, prizeEligible: 'Participant' }
];

export const initialReferrals = [
  { id: 'r1', referrerName: 'Amit Singh', referrerPhone: '9876543210', newMemberName: 'Deepak Kumar', dateJoined: '2026-08-02', discountApplied: true, status: 'Redeemed' },
  { id: 'r2', referrerName: 'Rahul Verma', referrerPhone: '9812345678', newMemberName: 'Simran Kaur', dateJoined: '2026-08-05', discountApplied: true, status: 'Active' },
  { id: 'r3', referrerName: 'Priya Sharma', referrerPhone: '9711223344', newMemberName: 'Neha Gupta', dateJoined: '2026-08-07', discountApplied: false, status: 'Pending' }
];

export const initialMapsChecklist = [
  { id: 'm1', task: 'Add 20+ High Quality interior & equipment photos', category: 'Photos', completed: true },
  { id: 'm2', task: 'Write keyword-rich business description with "Amar Colony Gym"', category: 'SEO', completed: true },
  { id: 'm3', task: 'Add accurate opening hours and contact phone number', category: 'Info', completed: true },
  { id: 'm4', task: 'Collect 15+ 5-Star reviews from existing members', category: 'Reviews', completed: false },
  { id: 'm5', task: 'Post 5 frequently asked Q&A items on Google Maps listing', category: 'Q&A', completed: false },
  { id: 'm6', task: 'Respond to every review with personalized thank you', category: 'Reputation', completed: true }
];

export const initialEarningsData = {
  baselineMonthlyRevenue: 150000, // ₹1,50,000 base revenue
  currentMonthlyRevenue: 210000,  // ₹2,10,000 generated with marketing
  commissionPercentage: 10,       // 10% profit deal
  monthlyLedger: [
    { month: 'June 2026', totalRevenue: 150000, newRevenue: 0, managerCommission: 0, status: 'Baseline' },
    { month: 'July 2026', totalRevenue: 185000, newRevenue: 35000, managerCommission: 3500, status: 'Paid' },
    { month: 'August 2026 (Current)', totalRevenue: 210000, newRevenue: 60000, managerCommission: 6000, status: 'Pending' }
  ]
};
