import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import Footer from "../Components/Footer";
import Trip from "../Components/Trip";

function Service(){
    return(
        <>
        <Navbar />
        <Hero 
            cName="hero-mid"
            heroImg="https://images.unsplash.com/photo-1476900543704-4312b78632f8?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            title="Services"
            btnClass="hide"
        />
        <Trip/>
        <Footer />
        </>
    )
}


export default Service;