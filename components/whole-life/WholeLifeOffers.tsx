
const services = [
  "High School Counselling",
  "College Counselling",
  "Career Counselling",
  "Internship Counselling",
  "Job Counselling",
  "Partner Introduction and Relationship Guidance",
  "Marriage and Premarital Counselling",
  "Employee Assistance Programme (EAP) Services",
  "Wellness and Other Support Services",
];

export default function WholeLifeOffers() {
  return (
    <section className="bg-[#F8F5F0] pt-16 pb-6 md:pt-20 md:pb-8">
      <div className="mx-auto max-w-7xl px-6">

        {/* WHAT WHOLELIFE OFFERS */}
        <div className="mx-auto mb-20 max-w-4xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#D7796C]">
            A Connected Journey
          </p>

          <h2 className="mb-6 text-3xl font-bold text-[#263F59] md:text-5xl">
            What WholeLife Offers
          </h2>

          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-[#64748B]">
            One connected programme supporting individuals and families
            through the important stages and decisions of life.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service}
              className="group flex items-center gap-4 rounded-2xl border border-[#E8E2DA] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCE9E3] text-lg font-bold text-[#D7796C] transition-colors group-hover:bg-[#D7796C] group-hover:text-white">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="text-base font-semibold leading-relaxed text-[#263F59]">
                {service}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
