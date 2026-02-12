import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from './icons';

export function Footer() {
  return (
    <footer className="bg-[#212A31] text-[#D3D9D4] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-white mb-4">UNIMART</h3>
            <p className="text-sm text-[#748D92]">
              The marketplace built by students, for students. Buy, sell, and exchange goods within your university community.
            </p>
          </div>
          
          {/* Contact Section */}
          <div>
            <h4 className="text-white mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#124E66]" />
                <span>support@unimart.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#124E66]" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#124E66]" />
                <span>Campus Center, University Ave</span>
              </div>
            </div>
          </div>
          
          {/* Social Section */}
          <div>
            <h4 className="text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-[#2E3944] rounded-full hover:bg-[#124E66] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-[#2E3944] rounded-full hover:bg-[#124E66] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-[#2E3944] rounded-full hover:bg-[#124E66] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-[#2E3944] rounded-full hover:bg-[#124E66] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-[#2E3944] text-center text-sm text-[#748D92]">
          <p>&copy; 2025 UNIMART. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
