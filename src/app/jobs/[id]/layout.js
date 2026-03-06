export default function JobDetailLayout({ children }) {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-[#afa096] bg-opacity-80 rounded-xl shadow-lg p-6 backdrop-blur-sm">
                {children}
            </div>
        </div>
    );
}