export default function Footer() {
  return (
    <footer className="bg-[#D7DFD9] mt-12">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8 text-sm text-[#1F4D2B]">
        <div>
          <h3 className="font-semibold mb-3">Get in touch</h3>
          <p>support@amrutam.global</p>
          <p className="mt-2">
            Amrutam Pharmaceuticals Pvt Ltd.,<br />
            chitragupt ganj, Nai Sadak, Lashkar,<br />
            Gwalior - 474001
          </p>
          <p className="mt-2">+91 9713171999</p>
          <div className="flex gap-3 mt-4">
            <div className="w-8 h-8 rounded-full bg-[#1F4D2B] opacity-80" />
            <div className="w-8 h-8 rounded-full bg-[#1F4D2B] opacity-80" />
            <div className="w-8 h-8 rounded-full bg-[#1F4D2B] opacity-80" />
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Information</h3>
          <ul className="space-y-1">
            <li>About Us</li>
            <li>Terms and Conditions</li>
            <li>Privacy Policy</li>
            <li>Privacy Policy for Mobile Apps</li>
            <li>Shipping, return and cancellation Policy</li>
            <li>International Delivery</li>
            <li>For Businesses, Hotels, and Resorts</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">
            Subscribe to our Newsletter and join Amrutam Family today!
          </h3>
          <div className="mt-4 flex max-w-md">
            <input
              type="email"
              placeholder="Your Email Address"
              className="flex-1 rounded-l-full px-4 py-2.5 text-sm outline-none"
            />
            <button className="rounded-r-full bg-black text-white px-5 text-sm">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
