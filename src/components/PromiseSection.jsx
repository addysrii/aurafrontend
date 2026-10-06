import React from 'react';

const SF = 'https://static1.squarespace.com/static/5f849628d9e593655838d0bf/t/';

export default function PromiseSection() {
  return (
    <section id="home-about" className="page-section">
      <div className="page-content">
        <div className="flowers-box">
          <img
            id="home-s2-left-1"
            className="about-flowers left"
            alt=""
            src={SF + '5f904a7b4c31c05f7dfa3947/1603291771331/davis-row-home-tulip.png'}
          />
          <img
            id="home-s2-center-1"
            className="about-flowers right"
            alt=""
            src={SF + '5fd0f0ae326be838644cb50c/1607528622691/davis-row-promise-petals.png'}
          />
          <img
            id="home-s2-right-1"
            className="about-flowers right"
            alt=""
            src={SF + '5fd0e10912264b5dfdd7b436/1607524618087/davis-row-lily-flower.png'}
          />
          <img
            id="home-s2-right-2"
            className="about-flowers right"
            alt=""
            src={SF + '5f904a70258d867e67afd6c3/1603291760750/davis-row-home-flower.png'}
          />
        </div>

        <div className="promise-wrap">
          <h4>✨ More Than A Match</h4>
          <h3>
            Dating, but with a <em>deeper</em> connection.
          </h3>
          <div className="promise-cols">
            <p>
              Modern dating can feel overwhelming. Endless profiles, endless swipes, and very little clarity. Aura takes a different approach. Because the right connection is more than a coincidence.
            </p>
            <p>
              By bringing astrology into the dating experience, Aura helps you understand potential compatibility on a deeper level. Discover how your personalities, energies, and astrological traits complement each other. <strong>Meet someone. Explore your connection. Let the stars add a little guidance.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
