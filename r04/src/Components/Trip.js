import TripData from './TripData'
import './TripStyles.css'


function Trip(){
    return(
        <div className='trip'>
            <h1>Recent Trips</h1>
            <p>You can discover unique
                destination using Google Maps
            </p>
            <div className='tripcard'>
               <TripData 
               image="https://www.holidify.com/images/bgImages/ALLEPPEY.jpg"
               heading="Trip in Alleppey"
               text="Officially called Alappuzha, Alleppey is known for its network of canals and 
               lagoons with beautiful backwaters and the houseboats offering overnight stays. Located in the southern 
               part of Kerala, the coastline of Alleppey offers some of the best beaches with water sports 
               during the dry season. Coupled with other beautiful places in Kerala like Munnar and Thekkady, 
               Alleppey is often considered for a great family vacation. "
               /> 

               <TripData 
               image="https://www.holidify.com/images/cmsuploads/compressed/mountain-3092438_960_720_20190313095203.jpg"
               heading="Trip in Manali"
               text="With spectacular valleys, breathtaking views, snowcapped mountains, and lush forests of oak, deodar, 
               and pine, Manali is a magical hill station at the northern end of Kullu valley in Himachal Pradesh. 
               Gifted to the world by the mighty Himalayas, it is known to be one of the most popular destinations for 
               Honeymooners. Manali offers magnificent views of the Pir Panjal and the Dhauladhar ranges, covered in a 
               thick blanket of snow for most of the year."
               />

               <TripData 
               image="https://www.holidify.com/images/compressed/1818.jpg?v=1.1"
               heading="Trip in Srinagar"
               text="Famously known as 'Heaven on Earth, Srinagar is located in the union territory of Jammu & Kashmir, 
               on the banks of river Jhelum. Known for its serene lakes, lush gardens, and Mughal-era 
               architecture, Srinagar is a timeless destination that beckons travelers from around the world. 
               Srinagar is known for the stationary houseboats and gondola-type rowboats- Shikaras on Dal Lake. Adorned with tranquil Dal Lake & Nigeen Lake, Srinagar is the dream destination family holidays. "
               />
            </div>
        </div>
    )
}

export default Trip