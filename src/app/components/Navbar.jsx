import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
    return (
        <nav style={{display:'flex', gap:12}}>
            <Link href="/">HOME</Link>
            <Link href="/jobs">JOBS</Link>
            <Link href="/jobs/new">NEW JOB</Link>
        </nav>        
    )
}
export default Navbar