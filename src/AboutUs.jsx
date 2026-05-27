import './AboutUs.css';

export default function AboutUs({ photos = [] }) {
  // Replace these local paths with your own image file names after copying them into public/assets/images
  const members = [
    { id: 1, name: 'John Doe', voiceType: 'Tenor', photo: '/assets/images/image1.jpg' },
    { id: 2, name: 'Jane Smith', voiceType: 'Soprano', photo: '/assets/images/image2.jpg' },
    { id: 3, name: 'Emily Johnson', voiceType: 'Alto', photo: '/assets/images/image1.jpg' },
    { id: 4, name: 'Michael Brown', voiceType: 'Bass', photo: '/assets/images/image2.jpg' },
  ];

  const achievements = [
    { year: 2020, milestone: 'Won National Choir Competition' },
    { year: 2021, milestone: 'Performed at the Grand Opera House' },
    { year: 2022, milestone: 'Released First Album' },
    { year: 2023, milestone: 'International Tour Across Europe' },
  ];

  return (
    <div className="about-us">
      {/* Intro Section */}
      <section className="intro-section">
        <h1>About Us</h1>
        <p>Welcome to Voices in Harmony, where music meets the soul. Our choir has been spreading joy and harmony through music for over a decade.</p>
        <p>Our mission is to inspire, uplift, and connect people through the power of choral music.   
        </p>
      </section>

      {/* Members Section */}
      <section className="members-section">
        <h2>Meet Our Members</h2>
        <div className="members-grid">
          {members.map((member) => (
            <div key={member.id} className="member-card">
              <img src={member.photo} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.voiceType}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements-section">
        <h2>Our Achievements</h2>
        <ul className="achievements-timeline">
          {achievements.map((achievement, index) => (
            <li key={index}>
              <span className="year">{achievement.year}</span>
              <span className="milestone">{achievement.milestone}</span>
            </li>
          ))}
        </ul>
      </section>

      {photos.length > 0 && (
        <section className="uploaded-moments-section">
          <h2>Choir Moments</h2>
          <div className="uploaded-moments-grid">
            {photos.map((photo) => (
              <div key={photo.id} className="uploaded-moment-card">
                <img src={photo.url} alt={photo.name} />
                <p>{photo.name}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}