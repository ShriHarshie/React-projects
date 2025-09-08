import DestinationData from './DestinationData';
import './DestinationStyles.css';

const Destination=() =>{
    return(
        <div className="destination">
            <h1>Popular Destination</h1>
            <p className='para'>Tours give you the opportunity to see a lot,within a time frame</p>
            <DestinationData
            className="first-des" 
            heading="Gangtok"
            text="Incredibly alluring, pleasantly boisterous 
                        and wreathed in clouds - Gangtok, 
                        the capital of Sikkim, is one of the most 
                        popular hill stations in India. 
                        Lying at the height of 1650 m above sea level, the town 
                        during its bright sunny days offers spectacular views of Mt. Kanchenjunga. Gangtok is a base for adventure enthusiasts comprising of trekkers and campers to the Himalayan mountain ranges. Dzongri Trek, Varsey/Barsey Trek, and Tholung Trek are among the 
                        most popular treks departing from Gangtok."
            img1="https://plus.unsplash.com/premium_photo-1697730418140-064a5b6c2e17?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            img2="https://images.unsplash.com/photo-1707098197566-38cdb1a98908?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            
            />
            
            <DestinationData
            className="first-des-reverse"
            heading="Udaipur"
            text="Udaipur, the City of Lakes stands as a jewel in the crown of Rajasthan, India. 
            Nestled amidst the Aravalli Range, this city captivates visitors with its regal charm, historic grandeur, and scenic landscapes. 
            Located around stunning water lakes and enveloped by the Aravalli Hills in all directions, Udaipur is known for its azure lakes, 
            magnificent palaces, vibrant culture and delectable food. Along with being a must-visit destination, it is also one of the best places to experience luxury in India."
            img1="https://images.unsplash.com/photo-1705039379347-8ec747e29749?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            img2="https://plus.unsplash.com/premium_photo-1697729844084-c03db2377161?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8dWRhaXB1cnxlbnwwfHwwfHx8MA%3D%3D"  
            />
            </div>
    )
}

export default Destination