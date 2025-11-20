import './App.css'
import Header from './components/Header/Header'
import Banner from './components/Banner/Banner'
import MoviesCard from './components/TrendingCard/MoviesCard'
import Movies from './components/Cards/Movies'
import { Trending,Actions, Comedy, Drama,Film_URL,Adventure,Horror, } from './utils/urls'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <div>
      <div className='header-banner'>
        <Header/>
        <div className='banner-main-div'>
            <Banner/>
        </div>
      </div >
      <div className='movie-card'>
          <MoviesCard title={"Trending Now"} url={Trending}/>
      </div>
        <Movies title={"Actions"} url={Film_URL} genere={Actions}/>
        <Movies title={"Comedy"} url={Film_URL} genere={Comedy}/>
        <Movies title={"Horror"} url={Film_URL} genere={Horror}/>
        {/* <Movies title={"Adventure"} url={Film_URL} genere={Adventure}/> */}
        <Movies title={"Drama"} url={Film_URL} genere={Drama}/>
        <Footer/>
    </div>
    
  )
}

export default App
