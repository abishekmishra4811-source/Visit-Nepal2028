import React from "react";


const Aboutus = () => {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Visit Nepal 2028</h1>
        <p>
          Promoting Nepal's natural beauty, cultural heritage, and hidden
          destinations to travelers from around the world.
        </p>
      </section>

      {/* About Content */}
      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
          Visit Nepal 2028 is a tourism awareness initiative dedicated to
          showcasing the beauty, culture, and adventure opportunities of Nepal.
          Our goal is to inspire travelers to explore not only famous landmarks
          but also the hidden gems scattered across the country.
        </p>

        <h2>Our Mission</h2>
        <p>
          To promote sustainable tourism, support local communities, and help
          visitors discover authentic experiences throughout Nepal.
        </p>

        <h2>Our Vision</h2>
        <p>
          To make Nepal one of the most loved travel destinations in the world
          by 2028 through responsible and meaningful tourism.
        </p>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <h2>Meet Our Team</h2>

        <div className="team-container">

          <div className="team-card">
            <img
              src=""
              alt="Team Member"
            />
            <h3>Abishek Mishra</h3>
            <p>Project Leader</p>
          </div>

          <div className="team-card">
            <img
              src=""
              alt="Team Member"
            />
            <h3>Bikash Poudel</h3>
            <p>Content Researcher</p>
          </div>

          <div className="team-card">
            <img
              src=""
              alt="Team Member"
            />
            <h3>Mahesh Dulal</h3>
            <p>Web Developer</p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Aboutus;