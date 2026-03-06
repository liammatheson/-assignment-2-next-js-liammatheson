import Link from "next/link";

const Navbar = () => {
    return (
        <nav className="flex gap-6 items-center px-6 py-3 bg-[#a99690] border-b-2 border-[#8e9a85]">
            <Link href="/" className="text-[#704747] font-black text-lg uppercase hover:text-[#5c4033] transition-colors">Home</Link>
            <Link href="/jobs" className="text-[#704747] font-black text-lg uppercase hover:text-[#5c4033] transition-colors">Jobs</Link>
            <Link href="/jobs/new" className="text-[#704747] font-black text-lg uppercase hover:text-[#5c4033] transition-colors">New Job</Link>
            <Link href="/dashboard" className="text-[#704747] font-black text-lg uppercase hover:text-[#5c4033] transition-colors">Dashboard</Link>
        </nav>
    );
};

export default Navbar;