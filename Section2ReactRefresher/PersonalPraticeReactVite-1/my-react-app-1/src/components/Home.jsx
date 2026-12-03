import { useNavigate } from "react-router-dom"

function Home() {
    const nav = useNavigate()

    const navToo = (destination)=>{
        nav(destination)
    }
  return (
    <div>
      <h1>Home</h1>
      <p>Welcome to the Home page!</p>
      <button onClick={navToo.bind(this, '/about')}>Go to About</button>
      <button onClick={navToo.bind(this, '/contact')}>Go to Contact</button>
    </div>
  )
}

export default Home
