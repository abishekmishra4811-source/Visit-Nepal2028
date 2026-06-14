import React from "react";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Visit Nepal 2028</h1>
        <p>
          Discover breathtaking mountains, vibrant cultures, ancient heritage,
          and unforgettable adventures in the heart of the Himalayas.
        </p>
      </section>

      {/* Why Visit Nepal */}
      <section className="about-nepal">
        <h2>Why Visit Nepal?</h2>
        <p>
          Nepal is a land of natural beauty, rich traditions, diverse cultures,
          and warm hospitality. From the world's highest peaks to peaceful
          valleys and historic temples, every journey in Nepal creates memories
          that last a lifetime.
        </p>
      </section>

      {/* Hidden Places Hint */}
      <section className="hidden-places">
        <h2>Hidden Gems of Nepal</h2>
        <div className="places-container">
          <div className="place-card">
            <h3>Untouched Lakes</h3>
            <p>
              Crystal-clear waters hidden among mountains await explorers
              seeking peace and natural beauty.
            </p>
          </div>

          <div className="place-card">
            <h3> Secret Valleys</h3>
            <p>
              Remote valleys preserve unique cultures, traditions, and stunning
              Himalayan landscapes.
            </p>
          </div>

          <div className="place-card">
            <h3> Scenic Hilltops</h3>
            <p>
              Experience magical sunrises above the clouds from Nepal's lesser-
              known viewpoints.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;