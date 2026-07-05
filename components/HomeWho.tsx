import Image from "next/image"

const HomeWho = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">WHO RIO IS FOR</p>
          <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Built for <span className="text-blue-600">Growth-Oriented Users</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 items-end">
          {/* Left */}
          <div className="text-center">
            <div className="mx-auto mb-6 relative h-[300px] w-[300px]">
              <div className="absolute -left-8 -top-6 z-0 h-[220px] w-[260px] rounded-[40%_60%_60%_40%] bg-blue-200" />
              <Image src="/for_students.png" alt="For Students" fill className="relative z-10 object-contain" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">For Students</h3>
            <p className="mt-4 max-w-xs mx-auto text-sm leading-7 text-slate-600">
              Build better study habits, stay consistent, and track measurable progress toward your academic goals.
            </p>
          </div>

          {/* Center */}
          <div className="text-center">
            <div className="mx-auto mb-6 relative h-[300px] w-[300px]">
              <div className="absolute left-1/2 top-0 -translate-x-1/2 z-0 h-[220px] w-[260px] rounded-[40%_60%_60%_40%] bg-blue-200" />
              <div className="relative z-10 mx-auto h-full w-full">
                <Image src="/for_professionals.png" alt="For Professionals" fill className="object-contain" />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">For Professionals</h3>
            <p className="mt-4 max-w-xs mx-auto text-sm leading-7 text-slate-600">
              Stay focused, manage your commitments effectively, and gain clear visibility into your performance and progress.
            </p>
          </div>

          {/* Right */}
          <div className="text-center">
            <div className="mx-auto mb-6 relative h-[300px] w-[300px]">
              <div className="absolute -right-8 -top-4 z-0 h-[240px] w-[300px] rounded-[40%_60%_60%_40%] bg-blue-200" />
              <div className="relative z-10 mx-auto h-full w-full">
                <Image src="/for_community.png" alt="For Learning Communities" fill className="object-contain" />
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
