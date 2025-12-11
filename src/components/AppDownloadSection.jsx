export default function AppDownloadSection() {
  return (
    <section className="bg-[#F8F1DB] py-12 mt-12">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-[1.3fr,1fr] gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D6640] mb-4">
            Download Amrutam Ayurveda App Now
          </h2>
          <p className="text-sm text-[#4A4A4A] max-w-xl mb-8">
            The Amrutam Ayurveda App is your one-stop app for all things Ayurvedic!
            Apart from mimicking the website, the app has added benefits.
          </p>

          <div className="grid grid-cols-2 gap-4 max-w-md mb-8">
            <div className="border border-[#d7cfb9] rounded-2xl px-4 py-3 text-sm">
              Access To Prescriptions
            </div>
            <div className="border border-[#d7cfb9] rounded-2xl px-4 py-3 text-sm">
              Track Health Efficiently
            </div>
            <div className="border border-[#d7cfb9] rounded-2xl px-4 py-3 text-sm">
              Direct Chat With Doctors
            </div>
            <div className="border border-[#d7cfb9] rounded-2xl px-4 py-3 text-sm">
              In-App Reminders For Consultations
            </div>
          </div>

          <div className="flex gap-4">
            <img src="/googleplay.png" alt="Google Play" className="h-12" />
            <img src="/appstore.png" alt="App Store" className="h-12" />
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-6 left-4 bg-[#2D6640] text-white rounded-2xl px-4 py-3 text-xs shadow-lg">
            <p className="opacity-80">Engagement Time</p>
            <p className="text-lg font-semibold">6m 33s</p>
          </div>
          <img
            src="/phone-mockup.png"
            alt="App preview"
            className="w-full max-w-xs mx-auto rounded-3xl shadow-xl"
          />
          <div className="absolute -bottom-4 right-0 bg-white rounded-2xl px-4 py-3 text-xs shadow-md">
            <p className="font-semibold text-[#2D6640]">10K+ Downloads</p>
          </div>
        </div>
      </div>
    </section>
  );
}
