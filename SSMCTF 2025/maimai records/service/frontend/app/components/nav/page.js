import Link from 'next/link'

export default function NavBar(){
    return(
        <nav className="w-full bg-gray-800 text-white p-4 shadow-md fixed top-0 left-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold hover:text-blue-300 transition-colors">
                    maimai records
                </Link>
                <ul className="flex space-x-6">
                    <li>
                        <Link href="/records" className="hover:text-blue-300 transition-colors">
                            Records
                        </Link>
                    </li>
                    <li>
                        <Link href="/keychecker" className="hover:text-blue-300 transition-colors">
                            Key checker
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    )
}