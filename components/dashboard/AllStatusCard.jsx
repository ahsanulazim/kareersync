"use client";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";

const AllStatusCard = ({ item }) => {
  return (
    <div className="card bg-dark-200 shadow-sm">
      <div className="card-body flex-row justify-between items-center max-sm:p-3">
        <div>
          <div>
            <h3 className="opacity-70 max-sm:text-[10px]">{item.title}</h3>
            <h2 className="card-title text-sm sm:text-2xl">{item.value}</h2>
          </div>
          <p className="text-success max-sm:text-[10px]">{item.highlight}</p>
        </div>
        <div className="size-14 sm:size-20">
          <CircularProgressbar
            value={item.value}
            text={`${item.value}%`}
            styles={buildStyles({
              pathColor: "#4caf50",
              textColor: "#fff",
              trailColor: "#220608",
            })}
          />
        </div>
      </div>
    </div>
  );
};

export default AllStatusCard;
