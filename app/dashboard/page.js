import AllStatusCard from "@/components/dashboard/AllStatusCard";
import statusCollection from "@/json/statusCollection.json";
import StackedBarChart from "@/components/dashboard/StackedBarChart";
import Link from "next/link";
import { LuBriefcaseBusiness } from "react-icons/lu";

const page = () => {
  return (
    <>
      <section className="mb-5">
        <h1>Dashboard Overview</h1>
        <p className="opacity-70">
          Welcome back, Alex. Your career trajectory is looking strong this
          month.
        </p>
      </section>
      <section className="@container mb-5">
        <div className="grid grid-cols-2 @6xl:grid-cols-4 gap-3 sm:gap-5">
          {statusCollection.map((item) => (
            <AllStatusCard key={item.id} item={item} />
          ))}
        </div>
      </section>
      <section className="">
        <div className="grid lg:grid-cols-4 grid-rows-2 gap-5">
          <div className="lg:col-span-3 row-span-2 bg-dark-200 p-7 rounded-box">
            <h3 className="text-lg">Total Projects</h3>
            <h2 className="text-3xl font-bold">100</h2>
            <StackedBarChart />
          </div>
          <div className="row-span-2 bg-dark-200 p-7 rounded-box">
            <div className="flex justify-between mb-5">
              <h3 className="text-lg">Recent Activities</h3>
              <Link href="/dashboard/resume" className="text-sm text-main">
                View All
              </Link>
            </div>
            <div>
              <ul>
                {Array.from({ length: 6 }).map((_, i) => (
                  <li key={i}>
                    <Link href="#" className="flex gap-3 items-start">
                      <div className="avatar avatar-placeholder">
                        <div className="bg-dark-300 text-neutral-content w-12 rounded-full">
                          <LuBriefcaseBusiness />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h3>Web Developer</h3>
                          <p className="opacity-70 text-xs">2h ago</p>
                        </div>
                        <p className="text-sm opacity-70">Nexoro Solution</p>
                        <progress
                          className="progress text-main"
                          value="70"
                          max="100"
                        ></progress>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
