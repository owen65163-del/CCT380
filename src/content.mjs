const city = "https://www.mississauga.ca";
const recreation = city + "/recreation-and-sports/";
const programs = recreation + "sports-and-activities/";
const locations = recreation + "locations-and-rentals/";
const venue = name => recreation + "locations/" + name + "/";
const directory = type => locations + "locations/" + (type ? "?location-type=" + type : "");
const uploads = city + "/wp-content/uploads/";

export const official = {
  city: city + "/",
  recreation,
  recreationWordmark: uploads + "sites/5/2019/10/03103631/Recreation-and-sports.svg",
  contact: recreation + "contact-recreation-and-sports/",
  registration: "https://anc.ca.apm.activecommunities.com/activemississauga/home?locale=en-US",
  terms: city + "/home/privacy-and-terms/"
};

const photo = (url, alt, source = recreation, dimensions) => ({
  src: url.startsWith("https://") ? url : uploads + url,
  alt,
  source,
  dimensions
});
const info = (title, text, url) => ({title, text, url});

const park = photo(
  "https://www.mississauga.ca/static/eventmanagement/1/events/banner/11959/playinthepark_web_25284_culevent1200.jpg",
  "Children run through a Mississauga playground during Play in the Park.",
  city + "/events-and-attractions/events-calendar/play-in-the-park/",
  [1200, 515]
);
const court = photo(
  "sites/5/2019/10/04160714/Cawthra-CC-gymnasium_sports.jpg",
  "Players use an indoor court at Carmen Corbasson Community Centre.",
  venue("carmen-corbasson-community-centre")
);
const centre = photo(
  "sites/6/2021/10/06120011/Image_ChurchillMeadowsCC_762x400.png",
  "Churchill Meadows Community Centre seen from outside.",
  city + "/miway-transit/announcements/service-to-churchill-meadows-community-centre-and-sports-park-starts-on-oct-25/",
  [762, 400]
);
const gym = photo(
  "sites/5/2019/10/03155927/MissValleys-fitness-2074.jpg",
  "Strength and cardio equipment in Terry Fox Fitness Centre.",
  venue("mississauga-valley-community-centre")
);
const rink = photo(
  "sites/5/2019/10/03160232/MissValleys-arena-2105.jpg",
  "An indoor ice rink seen from its bleachers.",
  venue("mississauga-valley-community-centre")
);
const indoorPool = photo(
  "sites/5/2019/10/03155859/MissValleys-pool-2085.jpg",
  "Lane ropes stretch across the indoor pool at Mississauga Valley Community Centre.",
  venue("mississauga-valley-community-centre")
);
const course = photo(
  "sites/7/2023/02/1_Lakeview-Golf-Course-16th-fairway.jpg",
  "Trees line the green fairway at Lakeview Golf Course.",
  programs + "golf/"
);

// Page order defines sibling order in the navigation and the facility directory.
export const pages = [
  {
    id: "home",
    title: "Recreation and Sports",
    intro: "Find a program, discover a place to play, and get active in Mississauga.",
    photo: park,
    source: recreation
  },
  {
    id: "programs-and-activities",
    title: "Programs and Activities",
    parent: "home",
    type: "catalog",
    intro: "Find an activity you enjoy, from art workshops and rec leagues to swimming and golf.",
    summary: "Find sports, fitness, swimming, art classes, and more.",
    photo: court,
    source: programs,
    section: "Browse activities",
    related: {
      heading: "Need a place for your activity?",
      intro: "Find space for a practice, class, meeting, or celebration.",
      links: ["rent-a-space"]
    }
  },
  {
    id: "arts-and-learning",
    title: "Arts and Learning",
    parent: "programs-and-activities",
    intro: "Learn something new through creative classes and workshops.",
    summary: "Try a class in art, dance, music, or another creative activity.",
    photo: photo(
      "sites/10/2025/05/13104249/SummerPreserves-300x200.jpg",
      "Hands-on activity at a Mississauga museum.",
      city + "/arts-and-culture/museums/registered-programs/",
      [300, 200]
    ),
    source: programs + "creative-and-learning/",
    section: "Explore classes and workshops",
    details: [
      info("Choose a class", "Look for arts, dance, music, and other creative programs that match your interests."),
      info("Check age and skill level", "Read the program listing for age ranges, experience levels, and any supplies you need."),
      info("Find dates and locations", "Browse by location and session in Active Mississauga.")
    ],
    action: ["Browse creative programs", official.registration]
  },
  {
    id: "sports-programs",
    title: "Sports Programs",
    parent: "programs-and-activities",
    intro: "Play for fun, practise a skill, or find a league.",
    summary: "Browse local sports programs and leagues.",
    photo: court,
    source: programs + "sports/",
    section: "Leagues",
    details: [
      info("Learn and play", "Check the City’s sports listings for lessons, registered programs, and drop-in activities.")
    ],
    action: ["Browse city sports programs", programs + "sports/"]
  },
  {
    id: "adult-soccer-league",
    title: "Adult Soccer League",
    parent: "sports-programs",
    intro: "Find out how to join a local soccer league as a player or with a team.",
    summary: "Find a division, see the season schedule, and learn how to register.",
    photo: photo(
      "sites/5/2019/10/11135140/PFFC-Fieldhouse.jpg",
      "Soccer players on the indoor turf at the Paramount Fine Foods Centre.",
      venue("paramount-fine-foods-centre")
    ),
    source: programs + "adult-soccer-league/",
    section: "League information",
    details: [
      info("Season and game schedule", "Check the league page for the next season, game times, and division options."),
      info("Team and individual registration", "Read the current registration instructions and fees before signing up."),
      info("Where to play", "Find venue and field information in the league schedule.")
    ],
    action: ["See league and registration details", programs + "adult-soccer-league/"]
  },
  {
    id: "fitness",
    title: "Fitness",
    parent: "programs-and-activities",
    intro: "Find ways to work out, join a class, or meet with a trainer.",
    summary: "Explore workouts, classes, and personal training.",
    photo: gym,
    source: programs + "fitness/",
    section: "Training options",
    details: [
      info("Group and drop-in fitness", "Browse the city’s fitness listings for schedules, program levels, and locations.")
    ],
    action: ["Browse fitness programs", programs + "fitness/"],
    related: {heading: "Related facilities", links: ["fitness-centres"]}
  },
  {
    id: "personal-fitness-training",
    title: "Personal Fitness Training",
    parent: "fitness",
    intro: "Work with a trainer to build an exercise plan around your goals.",
    summary: "Explore one-on-one training and find out how to get started.",
    photo: gym,
    source: programs + "personal-training/",
    section: "Training information",
    details: [
      info("Session options", "Explore personal training and aquatic training through the City’s program page."),
      info("Find a trainer", "Check the participating centres and contact a location to ask about availability."),
      info("Prepare for your first session", "Ask the centre about fees and discuss your goals with the trainer.")
    ],
    action: ["See personal training details", programs + "personal-training/"]
  },
  {
    id: "golf",
    title: "Golf",
    parent: "programs-and-activities",
    intro: "Find golf lessons and places to practise or play.",
    summary: "Explore lessons, practise your swing, and find a course.",
    photo: course,
    source: programs + "golf/",
    section: "Golf programs",
    details: [
      info("Lessons and programs", "Check the City’s golf program listings for upcoming sessions and skill levels."),
      info("Plan a round", "Compare the city courses and check current booking information before you visit.")
    ],
    action: ["See golf programs and bookings", programs + "golf/"],
    related: {heading: "Related facilities", links: ["golf-courses"]}
  },
  {
    id: "skating-and-hockey",
    title: "Skating and Hockey",
    parent: "programs-and-activities",
    intro: "Make time for a public skate, learn to skate, or play hockey.",
    summary: "Find lessons, public skating sessions, and hockey programs.",
    photo: rink,
    source: programs + "skating-and-hockey/",
    section: "Plan time on the ice",
    details: [
      info("Public skating", "Check the drop-in schedule for open skate sessions at city arenas."),
      info("Lessons and hockey", "Find programs by age and skill level before registering."),
      info("What to bring", "Review the equipment and helmet rules for the session you choose.")
    ],
    action: ["See skating and hockey schedules", programs + "skating-and-hockey/"]
  },
  {
    id: "swimming",
    title: "Swimming",
    parent: "programs-and-activities",
    intro: "Find a swim lesson, book time in the water, or choose a pool near you.",
    summary: "Find lessons, drop-in swims, and swimming schedules.",
    photo: photo(
      "sites/5/2026/07/21123121/IMG_2221-378x278.jpg",
      "City of Mississauga swimming lesson.",
      recreation,
      [378, 278]
    ),
    source: programs + "swimming/",
    section: "Swimming programs",
    details: [
      info("Swim lessons", "Browse lessons by age and ability, and check the prerequisites for your level."),
      info("Drop-in swims", "Look for recreational swims and lane swims in the current schedule."),
      info("Getting ready", "Read admission and supervision rules for your chosen pool before visiting.")
    ],
    action: ["See swimming lessons and schedules", programs + "swimming/"],
    related: {heading: "Find a pool", links: ["outdoor-pools", "indoor-pools"]}
  },
  {
    id: "therapeutic-exercise",
    title: "Therapeutic Exercise",
    parent: "programs-and-activities",
    intro: "Explore supported ways to stay active on land or in the water.",
    summary: "Find exercise options with added support or adaptations.",
    photo: photo(
      "2026/07/22110627/IMG_0346.jpeg",
      "A group takes part in an outdoor City of Mississauga activity.",
      city + "/city-of-mississauga-news/news/mississauga-named-ontarios-most-active-community-in-2026-participaction-community-challenge/",
      [2016, 1512]
    ),
    source: programs + "therapeutic/",
    section: "Program information",
    details: [
      info("Activities on land and in water", "See the City’s therapeutic recreation page for its exercise options."),
      info("Who can take part", "Check the program description for participation requirements and support options."),
      info("Dates and locations", "Use the current program listings or ask the centre about upcoming sessions.")
    ],
    action: ["See therapeutic program details", programs + "therapeutic/"]
  },
  {
    id: "facilities-and-rentals",
    title: "Facilities and Rentals",
    parent: "home",
    type: "catalog",
    intro: "Find somewhere to swim, skate, work out, or get together.",
    summary: "Find a recreation facility or book space for your group.",
    photo: centre,
    source: locations,
    section: "Find a place to play"
  },
  {
    id: "find-a-facility",
    title: "Find a Facility",
    parent: "facilities-and-rentals",
    type: "catalog",
    intro: "Choose a facility type to find a place to visit.",
    summary: "Browse arenas, community centres, golf courses, halls, and pools.",
    photo: centre,
    source: directory(),
    section: "Facility types",
    searchable: true
  },
  {
    id: "arenas",
    title: "Arenas",
    parent: "find-a-facility",
    intro: "Find indoor ice and check rink information before heading out.",
    summary: "Find ice rinks, skating sessions, and hockey venues.",
    photo: rink,
    source: directory("arenas"),
    section: "Arena locations",
    details: [
      info("Mississauga Valley Community Centre", "Find the arena, address, and facility details on the venue page.", venue("mississauga-valley-community-centre")),
      info("Plan your visit", "Check rink hours, public skate times, and accessibility information with the facility.")
    ],
    action: ["See all arenas", directory("arenas")]
  },
  {
    id: "community-centres",
    title: "Community Centres",
    parent: "find-a-facility",
    intro: "Find a community centre for programs, indoor activities, or a place to meet.",
    summary: "Explore local recreation centres and their amenities.",
    photo: centre,
    source: directory("community-centres"),
    section: "Community centre locations",
    details: [
      info("Churchill Meadows Community Centre", "See available facilities and services at Churchill Meadows.", venue("churchill-meadows-community-centre")),
      info("Mississauga Valley Community Centre", "See the arena, pool, fitness centre, and other amenities at this location.", venue("mississauga-valley-community-centre"))
    ],
    action: ["See all community centres", directory("community-centres")]
  },
  {
    id: "fitness-centres",
    title: "Fitness Centres",
    parent: "find-a-facility",
    intro: "Find a gym and check what equipment and services are available.",
    summary: "Find indoor gyms and workout facilities.",
    photo: gym,
    source: directory("fitness-centres"),
    section: "Fitness centre locations",
    details: [
      info("Terry Fox Fitness Centre", "Explore the fitness centre at Mississauga Valley Community Centre.", venue("mississauga-valley-community-centre")),
      info("Plan your visit", "Check the location page for hours, equipment, and accessible amenities.")
    ],
    action: ["See all fitness centres", directory("fitness-centres")]
  },
  {
    id: "golf-courses",
    title: "Golf Courses",
    parent: "find-a-facility",
    intro: "Compare the city’s public golf courses and plan your round.",
    summary: "Find Mississauga’s public golf courses and tee-time information.",
    photo: course,
    source: directory("golf-courses"),
    section: "Course locations",
    details: [
      info("BraeBen Golf Course", "Explore BraeBen’s courses, practice facilities, and booking options."),
      info("Lakeview Golf Course", "Check Lakeview’s course information and tee-time availability.")
    ],
    action: ["See golf courses and tee times", programs + "golf/"]
  },
  {
    id: "heritage-halls",
    title: "Heritage Halls",
    parent: "find-a-facility",
    intro: "Explore historic halls for meetings, gatherings, and community events.",
    summary: "Find historic venues and check available spaces.",
    photo: photo(
      "2026/10/23154352/Victory-Hall-Exterior-Image-1-e1792784741760-272x219.png",
      "The exterior of Malton Hall in Mississauga.",
      city + "/services-and-programs/business/doing-business-with-the-city/city-owned-properties-for-sale-lease-or-licensing/",
      [272, 219]
    ),
    source: directory("heritage-halls"),
    section: "Hall locations",
    details: [
      info("Malton Hall", "See the hall’s address and venue information.", venue("malton-hall")),
      info("Plan your visit", "Confirm room capacity, building access, and amenities with the venue.")
    ],
    action: ["See all heritage halls", directory("heritage-halls")]
  },
  {
    id: "outdoor-pools",
    title: "Outdoor Pools",
    parent: "find-a-facility",
    intro: "Find an outdoor pool and check when it opens for the season.",
    summary: "Find seasonal outdoor pools and swim times.",
    photo: photo(
      "2026/07/17160346/Applewood-Pool-web-014.jpg",
      "Applewood Outdoor Pool in Mississauga.",
      city + "/city-of-mississauga-news/news/city-outdoor-pools-and-recreation-programs-resume-normal-operations-as-air-quality-continues-to-improve/"
    ),
    source: directory("outdoor-pools"),
    section: "Outdoor pool locations",
    details: [
      info("Find a pool near you", "Browse city outdoor pools and check the location’s address and amenities."),
      info("Season and swim hours", "Check the current schedule before visiting. Outdoor hours vary by location and season.")
    ],
    action: ["See all outdoor pools", directory("outdoor-pools")]
  },
  {
    id: "indoor-pools",
    title: "Indoor Pools",
    parent: "find-a-facility",
    intro: "Find an indoor pool for a lesson, lane swim, or recreational swim.",
    summary: "Browse indoor pools and plan a visit any season.",
    photo: indoorPool,
    source: directory("indoor-pools"),
    section: "Indoor pool locations",
    details: [
      info("Mississauga Valley Community Centre", "Find pool information, available amenities, and the address.", venue("mississauga-valley-community-centre")),
      info("Swim hours and access", "Check each pool’s current schedule and accessibility information before visiting.")
    ],
    action: ["See all indoor pools", directory("indoor-pools")]
  },
  {
    id: "rent-a-space",
    title: "Rent a Space",
    parent: "facilities-and-rentals",
    intro: "Find space for a game, class, meeting, or celebration.",
    summary: "Explore spaces and see how to request a rental.",
    photo: photo(
      "sites/10/2022/06/20101706/SAIB-Rent-This-Venue-Gallery-6.jpg",
      "An event space inside the Small Arms Inspection Building.",
      city + "/arts-and-culture/locations/small-arms-inspection-building/rent-this-venue/"
    ),
    source: locations + "rentals/",
    section: "Rental information",
    details: [
      info("Choose a space", "Browse the City’s rental options for rooms, sports facilities, and event spaces."),
      info("Check availability and rates", "Look up the space, date, rental cost, and any additional requirements."),
      info("Request a rental", "Use the City’s rental page to find the booking or request process for your space.")
    ],
    action: ["See rental options and booking", locations + "rentals/"]
  },
  {
    id: "camps",
    title: "Camps",
    parent: "home",
    intro: "Find a camp that fits your child’s interests, age, and schedule.",
    summary: "Find camp activities, dates, and registration information.",
    photo: park,
    source: recreation + "camps/",
    section: "Camp information",
    details: [
      info("Pick an activity", "Browse arts, sports, swimming, and other camp themes."),
      info("Find dates and locations", "Check age ranges, meeting locations, and available weeks in Active Mississauga."),
      info("Support and inclusion", "See the City’s camp page for information about inclusion, support, and planning your first day.")
    ],
    action: ["Browse and register for camps", official.registration]
  },
  {
    id: "memberships",
    title: "Memberships",
    parent: "home",
    intro: "Choose a recreation membership for the ways you like to stay active.",
    summary: "Compare passes for the gym, swimming, skating, and more.",
    photo: gym,
    source: recreation + "memberships/",
    section: "Membership information",
    details: [
      info("Compare options", "Check the City’s list of fitness, swim and skate, walking track, and other memberships."),
      info("See what’s included", "Review the activities and facilities covered by each pass."),
      info("Rates and eligibility", "Check current pricing and any age or residency requirements before you purchase.")
    ],
    action: ["Compare current memberships", recreation + "memberships/"],
    related: {heading: "Related services", links: ["personal-fitness-training"]}
  }
];
