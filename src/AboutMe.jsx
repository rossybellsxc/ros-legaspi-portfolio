import React from "react";

const AboutMe = () => {
  return (
    <div className="flex left-24 w-full min-h-screen bg-red-200 h-auto justify-center z-0">
      <div className="text-justify w-3/4 justify-center text-2xl flex flex-col gap-y-5 my-20">
        <div className="flex flex-row justify-between items-center">
          <div>
            <p>
              Hello! My name is Rosuello, but you can call me Ross.
              <br />
              I'm a full-stack developer, specializing in Javascript and Java. And this is my updated portfolio.
            </p>
          </div>
          <div className="h-auto w-96 self-end">
            <img
              src="src\assets\profilepic.jpg"
              className="w-full h-full rounded-full object-center shadow-sm transition all"
            />
          </div>
        </div>
        <div>
          <p>
            &emsp; I was introduced to programming in highschool. I learned
            basic html and css. And then I enrolled with a Computer Engineering
            course in college, where I learned basics of different popular
            proramming language. We taught the basics of Python, C++, and PHP.
            We merely learned surface knowledge of those languages but it
            engraved to us the flow of computer programming.
          </p>
        </div>
        <div>
          <p>
            &emsp; My first job experience is in our College Internship. I was
            tasked to make a backup of the company's old websites using Git.
            After I graduated, I landed a job as Full Text Designer where I was
            tasked to fix issues on XMLs based on the company's DTD. And then
            after that, I landed another job as a Associate Software Engineer.
            We trained for 3 months as full-stack developers. We used Java and
            SpringBoot as backend and AngularJS for frontend. I was able to do
            intermediate projects and was able to pass the training. I was later
            then transferred as SAP Security Specialist where I was trained in
            SAP Security. I was tasked to fix authorization issues of SAP test
            users.
          </p>
        </div>
        <div>
          <p>
            &emsp; Right now I was studying ReactJS and TailwindCSS. I am really
            motivated in learning and mastering programming and hopefully be
            able to create my own game in the future.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
