import Navbar from './navbar_contact';
import Main from './Hero';
import './Home.css';

const Home = () => {
    return (
        <div>
            <Navbar />
            <Main />
        <div className="home">
            {/* Overlay content */}
            <div className="home_banner_area">
                <h1>Welcome</h1>
                <p>We are Thrilled</p>
                <button>Start Exploring</button>
            </div>
        </div>
        </div>
    )
}

export default Home;