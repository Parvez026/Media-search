
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="p-5 bg-(--c3) flex justify-between items-center">
            <h2 className="text-2xl font-bold">MediaSearch</h2>
            <div className="flex gap-4 font-semibold">
                <Link className="bg-(--c2) px-4 py-2 rounded text-black cursor-pointer active:scale-95" to="/">Search</Link>
                <Link className="bg-(--c2) px-4 py-2 rounded text-black cursor-pointer active:scale-95" to="/collection">Collection</Link>
            </div>
        </div>
  )
}

export default Navbar