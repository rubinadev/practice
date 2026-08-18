import React from "react";
import JobCard from "./components/JobCard";

const App = () => {
  const jobOpenings = [
    {
      id: 1,
      company: "Amazon",
      logo: "https://images.icon-icons.com/2699/PNG/512/amazon_logo_icon_169611.png",
      posted: "2 days ago",
      title: "Frontend React Developer",
      tag: "Full Time",
      level: "Mid Level",
      salary: "$70k - $90k",
      location: "Seattle, USA",
    },
    {
      id: 2,
      company: "Google",
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      posted: "1 day ago",
      title: "UI/UX Designer",
      tag: "Remote",
      level: "Senior Level",
      salary: "$95k - $120k",
      location: "California, USA",
    },
    {
      id: 3,
      company: "Microsoft",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      posted: "5 days ago",
      title: "Backend Node.js Developer",
      tag: "Full Time",
      level: "Senior Level",
      salary: "$100k - $130k",
      location: "Redmond, USA",
    },
    {
      id: 4,
      company: "Netflix",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      posted: "3 days ago",
      title: "DevOps Engineer",
      tag: "Hybrid",
      level: "Mid Level",
      salary: "$110k - $140k",
      location: "Los Angeles, USA",
    },
    {
      id: 5,
      company: "Spotify",
      logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
      posted: "Today",
      title: "Mobile App Developer",
      tag: "Full Time",
      level: "Junior Level",
      salary: "$60k - $80k",
      location: "Stockholm, Sweden",
    },
    {
      id: 6,
      company: "Adobe",
      logo: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_Logo.png",
      posted: "4 days ago",
      title: "Product Designer",
      tag: "Remote",
      level: "Senior Level",
      salary: "$90k - $115k",
      location: "San Jose, USA",
    },
    {
      id: 7,
      company: "Meta",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo.svg",
      posted: "6 days ago",
      title: "Full Stack Developer",
      tag: "Hybrid",
      level: "Mid Level",
      salary: "$105k - $135k",
      location: "Menlo Park, USA",
    },
    {
      id: 8,
      company: "Tesla",
      logo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
      posted: "2 hours ago",
      title: "Software Engineer",
      tag: "Full Time",
      level: "Entry Level",
      salary: "$80k - $100k",
      location: "Austin, USA",
    },
    {
      id: 9,
      company: "Airbnb",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg",
      posted: "1 week ago",
      title: "Frontend Engineer",
      tag: "Remote",
      level: "Senior Level",
      salary: "$115k - $145k",
      location: "San Francisco, USA",
    },
    {
      id: 10,
      company: "LinkedIn",
      logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
      posted: "3 hours ago",
      title: "Java Developer",
      tag: "Full Time",
      level: "Mid Level",
      salary: "$85k - $110k",
      location: "New York, USA",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (elem) {
        return (
          <JobCard
            key={elem.id}
            company={elem.company}
            post={elem.title}
            logo={elem.logo}
            posted={elem.posted}
            tag={elem.tag}
            level={elem.level}
            salary={elem.salary}
            location={elem.location}
          />
        );
      })}
    </div>
  );
};

export default App;
