import { Mail, Phone, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-gray-950/70">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Get In Touch
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Email */}
          <a
            href="mailto:mdsajidhossen4807@gmail.com"
            className="bg-gray-900/70 backdrop-blur-md rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all hover:scale-105 flex flex-col items-center gap-4"
          >
            <Mail className="text-purple-400" size={48} />
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-400">mdsajidhossen4807@gmail.com</p>
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:+8801610230949"
            className="bg-gray-900/70 backdrop-blur-md rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all hover:scale-105 flex flex-col items-center gap-4"
          >
            <Phone className="text-purple-400" size={48} />
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-gray-400">+880 1610 230949</p>
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/8801610230949"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900/70 backdrop-blur-md rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all hover:scale-105 flex flex-col items-center gap-4"
          >
            <MessageCircle className="text-purple-400" size={48} />
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
              <p className="text-gray-400">+880 1610 230949</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
