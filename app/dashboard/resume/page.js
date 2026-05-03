import ResumeTable from "@/components/dashboard/ResumeTable";

const page = () => {
  return (
    <>
      <section className="mb-5">
        <h1>Resume Tracker</h1>
        <p className="opacity-70">
          Manage and optimize your professional persona across different career
          trajectories.
        </p>
      </section>
      <section>
        <ResumeTable />
      </section>
    </>
  );
};

export default page;
