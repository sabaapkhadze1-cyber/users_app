
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="hero-section">
        <h2>კეთილი იყოს თქვენი მობრძანება!</h2>
        
        
        <img 
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
          alt="Coding setup" 
          className="hero-image"
        />

        <p>
          ეს არის ჩვენი მთავარი გვერდი. აქ ნახავთ ინფორმაციას ჩვენს შესახებ.
          თუ გსურთ გაეცნოთ ჩვენს მომხმარებლებს, დააჭირეთ ქვედა ღილაკს.
        </p>

        
        <button onClick={() => navigate('/users')} className="main-btn">
          მომხმარებლების ნახვა
        </button>
      </div>
    </div>
  );
};

export default Home;