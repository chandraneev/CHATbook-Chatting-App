import Navbar from "../Components/Navbar";
import Backtotop from "../Components/Backtotopcom";


function About (){
    return<>
    <Navbar/>
    <div className="aboutouter">
        <div className="aboutinner">
        <div className="innerleft">About Us</div>
        <div className="innerright">Welcome to our platform, a place where conversations begin, friendships grow, and people stay connected. We believe that communication is one of the most important parts of human life. Whether it is sharing your thoughts, exchanging ideas, catching up with friends, or meeting new people, every conversation has the power to create meaningful connections.
        Our goal is to make communication simple, comfortable, and accessible for everyone. We have created this platform to bring people closer through a smooth, user-friendly, and interactive messaging experience.</div>
        </div>
        <div className="aboutinner">
        <div className="innerleft">Our Mission</div>
        <div className="innerright"> Our mission is to make digital communication easier, faster, and more enjoyable. We want to provide a platform where users can connect with others, share their thoughts, and communicate without unnecessary complications.
        We believe that technology should bring people closer, not create distance. That's why we focus on building an environment where everyone can express themselves and enjoy meaningful conversations.</div>
        </div>
        <div className="aboutinner">
        <div className="innerleft">What We Offer</div>
        <div className="innerright">Our platform provides essential features to make your chatting experience simple and convenient:
        User Authentication: Create an account, log in securely, and manage your personal profile.
        Personal Profiles: Customize your profile and share information about yourself.
        Find People: Discover and connect with other registered users.
        Real-Time Messaging: Send and receive messages and enjoy smooth conversations.
        Online Status: Know when other users are available online.
        Chat History: Access your previous conversations and continue where you left off.
        Simple Interface: Enjoy a clean, responsive, and user-friendly design.</div>
        </div>
        <div className="aboutinner">
        <div className="innerleft">Our Vision</div>
        <div className="innerright">Our vision is to build a communication platform that brings people together regardless of distance. We aim to continuously improve our platform by introducing useful features, enhancing performance, and creating a better user experience.
        We want every user to feel comfortable, connected, and valued whenever they visit our platform.</div>
        </div>
        <div className="aboutinner">
        <div className="innerleft">Why Choose Us?</div>
        <div className="innerright">We understand that people want a messaging experience that is simple, reliable, and easy to use. That's why we focus on simplicity, accessibility, smooth interactions, and continuous improvement.
        Whether you want to have a casual conversation, share important information, or stay connected with someone special, our platform is designed to make those moments easier.</div>
        </div>
        <div className="aboutinner">
        <div className="innerleft">Technology Behind Our Platform</div>
        <div className="innerright">We use modern web technologies to build a smooth and responsive chatting experience. Our application is developed using:
        React.js – For building an interactive and dynamic user interface.
        Node.js – For server-side JavaScript execution.
        Express.js – For handling backend operations and APIs.
        MongoDB – For storing user information and conversations.
        Socket.IO – For real-time communication and instant message delivery.
        These technologies help us create a modern, scalable, and interactive web application.</div>
        </div>
        <div className="aboutinner">
        <div className="innerleft">Let's Stay Connected!</div>
        <div className="innerright">Every great friendship starts with a conversation. We invite you to join our platform, connect with people, share your thoughts, and create meaningful memories.
        Thank you for being a part of our journey. Your connections make our platform special.
        Connect More. Communicate Better. Stay Together.</div>
        </div>
    </div>
    <Backtotop/>
    </>
}

export default About;