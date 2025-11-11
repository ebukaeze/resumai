import React from 'react';
import {resumes} from "../../constants";
import {Link} from "react-router";
import ScoreCircle from "~/components/ScoreCircle";


function ResumeCard({resume:{id, companyName, jobTitle, feedback, resumePath, imagePath}}: {resume: Resume}) {
    return (
        <>
            <Link to={`/resume/${id}`} className="resume-card animate-in fade-in duration-1000">
                <div className="resume-card-header">
                 <div className="flex flex-col gap-2">
                     <h2 className="font-bold !text-black break-words">{companyName}</h2>
                     <h3 className="text-lg text-gray-500 break-words">{jobTitle}</h3>
                 </div>
                    <div className="flex-shrink-0">
                    <ScoreCircle score={feedback.overallScore}/>
                    </div>
                </div>
                <div className="gradient-border fade-in animate-in duration-1000">
                    <div className="w-full h-full">
                        <img
                        src={imagePath}
                        alt="Resume"
                        className="w-full h-[310px] max-sm:h-[210px] object-contain"/>
                    </div>
                </div>
            </Link>
        </>
    )
}

export default ResumeCard;