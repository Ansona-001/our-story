export default function Letters() {
  return (
    <section className="max-w-5xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-serif text-center mb-12">
        Letters From the Heart
      </h2>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-white p-8 rounded-xl shadow">
          <h3 className="font-serif text-2xl mb-4">From Stelbin</h3>
          <p>
            From the moment I met you, I knew my life had changed forever...
          </p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow">
          <h3 className="font-serif text-2xl mb-4">From Ansona</h3>
          <p>Loving you has been the easiest and most beautiful thing...</p>
        </div>
      </div>
    </section>
  );
}
