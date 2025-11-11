import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import {resumes} from "../../constants";
import ResumeCard from "~/components/ResumeCard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumai" },
    { name: "description", content: "An AI resume assistant" },
  ];
}

export default function Home() {
  return (
      <main className=" bg-[url('/images/bg-main.svg')] bg-cover">
          <Navbar />
          <section className="main-section">
              <div className="page-heading gap-16">
                  <h1>Track Your Applications and Let's Resumai Do the Rest</h1>
                  <h2>Review your submissions and check AI-Powered feedbacks</h2>
              </div>
        <section className="w-full flex flex-col items-center justify-center md:flex-row gap-6 flex-wrap">
              {resumes.map((resume) =>(
                  <div className="resume-section mb-6">
                  <ResumeCard resume={resume} />
                  </div>
              ))}


         </section>
          </section>
      </main>
  );
}
