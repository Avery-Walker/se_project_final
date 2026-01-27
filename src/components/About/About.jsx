import "./About.css";
import averyProfile from "../../assets/Avery.Profile.PNG";

function About() {
  return (
    <section className="about">
      <div className="about__container">
        <div className="about__image-wrapper">
          <img src={averyProfile} alt="Avery" className="about__image" />
        </div>

        <div className="about__content">
          <h2 className="about__title">About the author</h2>
          <p className="about__text">
            Hi! My name is Avery Walker. I am an aspiring software engineer with
            a passion for learning and a dedication to ensuring the desired
            product meets the expected outcome for everyone! The technologies I
            know are React, JavaScript, HTML, CSS, and Python. I am currently
            expanding my knowledge in full-stack development and looking forward
            to building more complex applications. I also desire to learn more
            about Artificial Intelligence and cloud services. In the future, I
            will learn additional languages to become a well rounded Software
            Engineer. I look forward to building for and with you!
          </p>
          <p className="about__text">
            I have had many personal challenges while learning with Tripleten,
            including sickness, balancing multiple jobs, raising two children,
            and spending time with my amazing wife! I have learned how to
            prioritize task and balance multiple full workloads while maintaing
            a positive attitude and hitting goals with the proper expectations
            being met. I am excited to bring this same dedication and passion to
            my future career as a Software Engineer.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
