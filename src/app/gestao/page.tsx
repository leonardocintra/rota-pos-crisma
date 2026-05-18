import TopAppBar from "@/components/TopAppBar";
import BottomNavBar from "@/components/BottomNavBar";
import PassengerCard from "@/components/ui/PassengerCard";
import VehicleCard from "@/components/ui/VehicleCard";
import Image from "next/image";

export default function Gestao() {
  const parents = [
    {
      id: 1,
      name: "Roberto Silva",
      role: "Pai Principal",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDLRzweyH0iJbN1zznC_2cNi2Zzg7dMZ1ffjBgnO2qbA3Rcf29_xACYuha1lRyVffIIHFi01K6Uo55EEaksq2oCrHlNjXuvLEWGVc6q0MsUylmLklSFMis4TP_zAEPEQiwNREZDNL7LnFXAMdmFUNXdJGohcht3SR6rfLCo6zZFJf686YFBv7QQhK2PWcYlAhDa7eq7qhEceNm7MFuEMznR-Lu7HXAGJUywjAccglaE-R23YdMaLXhuPv8MC0vipq866-Hp_JCiPBs",
    },
    {
      id: 2,
      name: "Ana Silva",
      role: "Mãe",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBEpwyFiC52zOPe3sUSsUXP4dijcvt757n6T7SPEq-PLhY4DCSZUqyCTkD5otH15_IGKSWIxOXLEzDvvl-ae2pDy5UYG3gkRjF-tiXHEG0I8SXQvQCnJUPD29FC_hFIGE0YNezf4SRPlsXhkb73e5fDwC6uerVElET3Rmy_KzxSorYHHDLj9VIJu-EHRo7xk8j-MiUrtNv1LEssgt2Rld0lfeg0RGZC9wyox8gUYHhxE2Ic4iuYOEHqGCZqxHgaXV9Ak05QQjtUfXI",
    },
  ];

  const teens = [
    {
      id: 1,
      name: "Lucas Silva",
      status: "Seguro",
      address: "Rua das Flores, 123 - Apto 45. Centro, São Paulo - SP",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCfs5BXnTA45zS9uzhlCbBzaY8Gb-nGL6bihOL7Zds6VQQY6YmSvd2bmf-oJcaa22axI-6XQs57JaK0h395RL3ij-KD27a8laWp_i5R_LX9UAnEP0hoG4qtb-QCgEoLiGc2Q6GjTBEPmNsG2YGe-PAd-NW7ga9XFBuugJ2v0S_7A_1SyvudmiDnny_LfdmjbrQJJ2ydwrupjNJcug5wlyIvIdY7dPLwggOEXHzH6l6DgL-aIpZmfzqe7_u6UKnpS6wVRO2cIc9Iq_Y",
      ringColor: "ring-secondary-container",
      statusBg: "bg-secondary-container",
      statusColor: "text-on-secondary-container",
    },
    {
      id: 2,
      name: "Mariana Silva",
      status: "Offline",
      address: "Av. Paulista, 1000. Bela Vista, São Paulo - SP",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCg9uNu2vXrROfwQX1j-_CSwwcbyqQMU8aoioSfFLyR0ViAuLanLqw-SYKDz_8ZNzYbzmNNR2whrNw9gvCBCToi1VOUBOk37TznDpFVIT8vBULMZOp4xtZ-KmddwNIe5Az4OVV6AexZV8qOUdyf_ayBItqSrXHH-RWizkUJ1GHxS-h5e7TeOphdvXSYBCS5xEzzEw2_fi3YC3STRBjVOLc5JpiXP6br23CMlF3lUM5ZB7OrbudcZvizmUsEcLyuCW6p8fUGM1joaFQ",
      ringColor: "ring-surface-variant",
      statusBg: "bg-surface-variant",
      statusColor: "text-on-surface-variant",
    },
  ];

  return (
    <>
      <TopAppBar />
      <main className="max-w-5xl mx-auto px-margin-mobile md:px-margin-desktop py-lg space-y-xl pb-[100px] w-full mt-[72px]">
        
        {/* Casal Responsável */}
        <section className="space-y-md">
          <div className="flex justify-between items-center">
            <h2 className="font-headline-md text-headline-md text-on-surface">Casal Responsável</h2>
            <button className="flex items-center gap-xs bg-primary text-on-primary font-label-md text-label-md px-sm py-base rounded-full hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Adicionar
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            {parents.map((parent) => (
              <div
                key={parent.id}
                className="bg-surface rounded-xl p-md flex items-center gap-md border border-outline-variant shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 relative">
                  <Image src={parent.image} alt={parent.name} fill className="object-cover" sizes="56px" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-body-lg text-body-lg font-semibold text-on-surface">{parent.name}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">{parent.role}</p>
                </div>
                <button className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Adolescentes Cadastrados */}
        <section className="space-y-md">
          <div className="flex justify-between items-center">
            <h2 className="font-headline-md text-headline-md text-on-surface">Adolescentes Cadastrados</h2>
            <button className="flex items-center gap-xs bg-primary text-on-primary font-label-md text-label-md px-sm py-base rounded-full hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Adicionar
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
            {teens.map((teen) => (
              <div
                key={teen.id}
                className="bg-surface rounded-xl p-md flex flex-col gap-sm border border-outline-variant shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-sm">
                    <div className={`w-12 h-12 rounded-full overflow-hidden shrink-0 ring-2 ${teen.ringColor} relative`}>
                      <Image src={teen.image} alt={teen.name} fill className="object-cover" sizes="48px" />
                    </div>
                    <div>
                      <h3 className="font-body-lg text-body-lg font-semibold text-on-surface">{teen.name}</h3>
                      <span className={`inline-flex items-center ${teen.statusBg} ${teen.statusColor} font-label-sm text-label-sm px-2 py-0.5 rounded-full mt-1`}>
                        {teen.status}
                      </span>
                    </div>
                  </div>
                  <button className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors">
                    <span className="material-symbols-outlined text-[20px]">edit</span>
                  </button>
                </div>
                <div className="pt-sm border-t border-outline-variant/30 flex items-start gap-xs text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px] mt-0.5">location_on</span>
                  <p className="font-body-md text-body-md">{teen.address}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Veículos Cadastrados */}
        <section className="space-y-md">
          <div className="flex justify-between items-center">
            <h2 className="font-headline-md text-headline-md text-on-surface">Veículos Cadastrados</h2>
            <button className="flex items-center gap-xs bg-primary text-on-primary font-label-md text-label-md px-sm py-base rounded-full hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Adicionar
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
            <VehicleCard
              title="Honda Civic Preto"
              subtitle="ABC-1234"
              layout="horizontal"
              action={
                <button className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              }
            />
            <VehicleCard
              title="Jeep Compass Branco"
              subtitle="XYZ-9876"
              layout="horizontal"
              action={
                <button className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              }
            />
          </div>
        </section>
      </main>

      <BottomNavBar />
    </>
  );
}
