import Image from "next/image"

const HomeWho = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">WHO RIO IS FOR</p>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl sm:text-5xl">
            Built for <span className="text-blue-600">Growth-Oriented Users</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-3 items-end">
          {/* Left */}
          <div className="text-center">
            <div className="mx-auto mb-6 relative h-[240px] w-full max-w-[280px]">
              <div
                className="absolute inset-0 bg-blue-200 z-0"
                style={{ borderRadius: "62% 38% 46% 54% / 60% 44% 56% 40%" }}
              />
              <div className="relative z-10 mx-auto h-full w-full">
                <Image
                  src="/for_students.png"
                  alt="For Students"
                  fill
                  className="object-contain drop-shadow-lg"
                />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">For Students</h3>
            <p className="mt-4 max-w-xs mx-auto text-sm leading-7 text-slate-600">
              Build better study habits, stay consistent, and track measurable progress toward your academic goals.
            </p>
          </div>

          {/* Center */}
          <div className="text-center">
            <div className="mx-auto mb-6 relative h-[240px] w-full max-w-[280px]">
              <div
                className="absolute inset-0 bg-blue-200 z-0"
                style={{ borderRadius: "50% 50% 40% 60% / 55% 45% 55% 45%" }}
              />
              <div className="relative z-10 mx-auto h-full w-full">
                <Image
                  src="/for_professionals.png"
                  alt="For Professionals"
                  fill
                  className="object-contain drop-shadow-lg"
                />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">For Professionals</h3>
            <p className="mt-4 max-w-xs mx-auto text-sm leading-7 text-slate-600">
              Stay focused, manage your commitments effectively, and gain clear visibility into your performance and progress.
            </p>
          </div>

          {/* Right */}
          <div className="text-center">
            <div className="mx-auto mb-6 relative h-[240px] w-full max-w-[280px]">
              <div
                className="absolute inset-0 bg-blue-200 z-0"
                style={{ borderRadius: "38% 62% 54% 46% / 44% 56% 44% 56%" }}
              />
              <div className="relative z-10 mx-auto h-full w-full">
                <Image
                  src="/for_community.png"
                  alt="For Learning Communities"
                  fill
                  className="object-contain drop-shadow-lg"
                />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">For Learning Communities</h3>
            <p className="mt-4 max-w-xs mx-auto text-sm leading-7 text-slate-600">
              Foster accountability, encourage consistent participation, and track progress across members and learning programs.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeWho
