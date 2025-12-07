import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8 border-t-2 border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-0.5 mb-4">
              <Image src="/logo1.png" alt="REVO Logo" width={80} height={80} className="h-20 w-20" />
              <span className="text-3xl font-rubik-mono text-white">REVO</span>
            </div>
            <p className="text-gray-400 mb-4">
              Transform your restaurant with modern digital ordering technology. Reduce wait times, increase sales, and delight customers.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="#challenges" className="text-gray-400 hover:text-white transition-colors">Challenges</Link></li>
              <li><Link href="#solution" className="text-gray-400 hover:text-white transition-colors">Solution</Link></li>
              <li><Link href="#results" className="text-gray-400 hover:text-white transition-colors">Results</Link></li>
              <li><Link href="#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Revo.official1612@gmail.com</li>
              <li>+91 9895911997</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} REVO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
