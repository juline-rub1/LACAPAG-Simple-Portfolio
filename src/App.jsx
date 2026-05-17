import { useState } from 'react'
import heroImg from './assets/ju.jpg' 
import './App.css'

function App() {
 
  const [count, setCount] = useState(0)

 
  const student = {
    name: "Juline Rubi Lacapag",
    age: 20,
    location: "Cangbagsa, Larena, Siquijor",
    about: "I am a passionate Diploma in Information Technology student who loves building interactive web applications and exploring new technologies but lazy to do it.",
    hobbies: ["Kaun", "Tulog", "Tambay", "Dula"],
    favoriteFood: "Basta lami"
  }

  return (
    <>
      <section id="center">
        {/* Profile Header */}
        <div className="hero">
          <img src={heroImg} className="profile-pic" alt="Profile" />
        </div>

        <div className="profile-info">
          <h1>{student.name}</h1>
          <p className="subtitle">Student & Boutan</p>
          
          <div className="details-grid">
            <p><strong>Age:</strong> {student.age}</p>
            <p><strong>Address:</strong> {student.location}</p>
          </div>

          <hr />

          <div className="bio-section">
            <h3>About Me</h3>
            <p>{student.about}</p>
          </div>

          <div className="preferences">
            <h3>Favorite Hobbies</h3>
            <ul>
              {student.hobbies.map((hobby, index) => (
                <li key={index}>{hobby}</li>
              ))}
            </ul>

            <h3>Favorite Food</h3>
            <p>{student.favoriteFood}</p>
          </div>
        </div>

        
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App