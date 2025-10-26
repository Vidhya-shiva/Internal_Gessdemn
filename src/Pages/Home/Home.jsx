import Clients from "./Clients";
import Connect from "./Connect";
import Content from "./Content";
import Hero from "./Hero";
import Tech from "./Tech";

const Home = () => {

  return (

    <div className="w-full">
             {/* Hero Section with Video Carousel */}
                <Hero />

             {/* Client Section */}
                <Clients />
        
             {/* Clients Section */}
                <Content />
             
             {/* Tech Section */}
                <Tech />

            {/*Connect Section */}
               <Connect autoOpen={true} /> 
    </div>

  );

};

export default Home;