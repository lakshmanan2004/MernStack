import './index1.css';
import profileImg from './assets/man.png';

export function Header(){
  return(
    <header className="header">
      <h2 className="header-title">My Profile</h2>
    </header>
  );
}

export function ProfileCard(){
  return(
    <div className="profile-card">
      <img 
        src={profileImg}
        alt="profile"   
        className="profile-img"
      />

      <h3 className="profile-name">Lakshmanan G</h3>
      <p className="profile-role">Full Stack Developer</p>
      <p className="profile-bio"> Passionate about building intuitive, accessible, and delightful web
        experiences. Always learning and exploring modern front-end technologies.</p>
      <button className="contact-btn">Contact Me</button>
    </div>
  );
}

export function Footer(){
  return( 
    <footer className="footer">
      <p>&copy; 2024 Lakshmanan G</p>
    </footer>
  );
}
 
export default function App(){
  return(
    <div className="app-container">
      <Header />
      <main className="main-content">
        <ProfileCard />
      </main>
      <Footer />
    </div>
  );
}