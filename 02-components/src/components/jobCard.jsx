import { Bookmark } from "lucide-react";
import React from "react";

const JobCard = (props) => {
  return (
    <div className="card">
      <div>
        <div className="top">
          <img src={props.logo} alt={props.company} />

          <button>
            Save
            <Bookmark size={12} />
          </button>
        </div>

        <div className="center">
          <h3>
            {props.company}
            <span>{props.posted}</span>
          </h3>

          <h2>{props.post}</h2>

          <div className="tag">
            <h4>{props.tag} </h4>
            <h4>{props.level} </h4>
          </div>
        </div>
      </div>

      <div className="bottom">
        <div>
          <h3> {props.salary}</h3>
          <p>{props.location}</p>
        </div>

        <button>Apply Now</button>
      </div>
    </div>
  );
};

export default JobCard;
