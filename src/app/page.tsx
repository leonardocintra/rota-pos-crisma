"use client";

import TopAppBar from "@/components/TopAppBar";
import BottomNavBar from "@/components/BottomNavBar";
import VehicleCard from "@/components/ui/VehicleCard";
import PassengerCard from "@/components/ui/PassengerCard";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [selectedVehicle, setSelectedVehicle] = useState(1);
  const [confirmedPassengers, setConfirmedPassengers] = useState<number[]>([1, 2, 3]);

  const togglePassenger = (id: number) => {
    if (confirmedPassengers.includes(id)) {
      setConfirmedPassengers(confirmedPassengers.filter((pid) => pid !== id));
    } else {
      setConfirmedPassengers([...confirmedPassengers, id]);
    }
  };

  const passengers = [
    {
      id: 1,
      name: "Lucas Silva",
      location: "Colégio Central",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDLDQG3cp-aBwxmTbKP5y5mQWU4Y1uibuLfcCOQEsZA2shoTwdfFGIyJfyIMFjJnioqc21INZAL9TODF6WIYeYWwx81JxRrEM8QpxraT73NcYCUNvgcD6TT9trmugVBzFATfp_fDFiTDMPvi57vG0x-hiEhR5n7GBlRWTL4J4ZMdJLzk_cZgL_h1noKFQ6AbJHlkaRPKiiTZhsirZpP-wTX6RQsR_M4_7yIYRGFkjzetf8u_xatgS_xFbtqosQVb_IbzJ4zrm7bE7k",
      absent: false,
    },
    {
      id: 2,
      name: "Mariana Costa",
      location: "Residência",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCd5ctCFHxpa8MJgCmnVo2-LQaCEpU4_hILPN2YyWqIADNx_Y7S6E1HOQuOuzWgNrWe8kESw2DDxbHjPXzWIPO30q6IZm7m7-f4DsIuhvxj_gigyIWEw7gnvlDNbWL84DQRqpHQxCuCDV_9KgYtJIePSdWuSNU1_fGj2uqVfEvDmYKk37r0ushGM0xb9R-yNriH1l3InDq7Fsjj66vYOR1P8AzorooZ2fpLy0xcS7qXADNPIEk0TER4w4fW2rb98i-ELR-rrK6NdoE",
      absent: false,
    },
    {
      id: 3,
      name: "Pedro Santos",
      location: "Clube Esportivo",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAZxyAOcozK9n88wl69hnAf88KDN4LGL7BJLIBicglzeeMiNpEucKYw99tTnMkwvfWHjbUMsV2b-wv0qCXCg0LFFoqeGQ0q19HYRmkVbDdT9oPhInOmPukbE3gydjOqRJlXo0k6VQe_lYRHeZLbd4VF828Tez6I7QkXNtzXVxo0ovazANEXy1xiHQTWVe_nvHCni1IRBxOxsR3jO8O7xoum5eyMyGDoRTYnOJNZtv8zuHIc5mARUwVdy_Kodv5uW5CKpKBjyLzxgCI",
      absent: false,
    },
    {
      id: 4,
      name: "Ana Oliveira",
      location: "Aviso: Faltará hoje",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBCwWrjUUqeNtRfd7_3g6Fk-DMZwSKjujLh7JxOcu-kEnktryrYGQrWTJlb7u3mM17967F4iN2zmFW40efoQ_XtbLpwoz4ZffQpxUJ0jG0mrxyLraag07r8TKF9Cto8Dhp5ZTX-_yRvcsytsXHUEBUjmf-vAo5yGd4EalC54Bd1RALxSWRbVqcWmBH47MMBWibb7-NuKW3QlTwE91ZmcRSQPc_EjFQaGNEKaeST5e6CNYTnTtREgBmdNEM4EyiWAGKL5I3Q3Utei3M",
      absent: true,
    },
  ];

  return (
    <>
      <TopAppBar />
      <main className="pt-[80px] pb-[180px] px-margin-mobile flex flex-col gap-xl max-w-2xl mx-auto w-full">
        <div className="flex flex-col gap-xs mt-md">
          <h2 className="font-headline-md text-headline-md text-on-surface">Sessão de Hoje</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Confirme o veículo e os passageiros antes de iniciar o trajeto.
          </p>
        </div>

        <section className="flex flex-col gap-sm">
          <div className="flex justify-between items-end">
            <h3 className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wider">
              Veículos (Máx 2)
            </h3>
            <span className="font-label-sm text-label-sm text-primary bg-primary-fixed px-2 py-1 rounded-full">
              {selectedVehicle ? "1 selecionado" : "Nenhum selecionado"}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-md">
            <VehicleCard
              title="Van Principal"
              subtitle="Placa ABC-1234 • 12 Vagas"
              icon="airport_shuttle"
              layout="vertical"
              selected={selectedVehicle === 1}
              onClick={() => setSelectedVehicle(1)}
            />
            <VehicleCard
              title="Carro Apoio"
              subtitle="Placa XYZ-9876 • 4 Vagas"
              icon="directions_car"
              layout="vertical"
              selected={selectedVehicle === 2}
              onClick={() => setSelectedVehicle(2)}
            />
          </div>
        </section>

        <section className="flex flex-col gap-sm">
          <div className="flex justify-between items-center border-b border-surface-variant pb-xs">
            <h3 className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wider">
              Passageiros Cadastrados
            </h3>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {confirmedPassengers.length} de {passengers.filter((p) => !p.absent).length} confirmados
            </span>
          </div>
          <div className="flex flex-col gap-base">
            {passengers.map((passenger) => {
              const isConfirmed = confirmedPassengers.includes(passenger.id);

              return (
                <PassengerCard
                  key={passenger.id}
                  name={passenger.name}
                  subtitle={passenger.absent ? passenger.location : `Embarque: ${passenger.location}`}
                  imageUrl={passenger.image}
                  isAbsent={passenger.absent}
                  indicatorColor={!passenger.absent ? "bg-secondary" : undefined}
                  onClick={() => !passenger.absent && togglePassenger(passenger.id)}
                  action={
                    !passenger.absent ? (
                      <div
                        className={`flex items-center justify-center w-6 h-6 rounded ${
                          isConfirmed
                            ? "bg-primary border border-primary text-on-primary"
                            : "border-2 border-outline-variant"
                        }`}
                      >
                        {isConfirmed && (
                          <span
                            className="material-symbols-outlined text-[18px]"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            check
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center justify-center w-6 h-6 rounded border-2 border-outline-variant" />
                    )
                  }
                />
              );
            })}
          </div>
        </section>
      </main>

      <div className="fixed bottom-[72px] left-0 w-full px-margin-mobile py-md bg-gradient-to-t from-background via-background to-transparent pointer-events-none z-40 max-w-2xl mx-auto right-0">
        <Link
          href="/rota"
          className="pointer-events-auto w-full bg-primary text-on-primary font-body-lg text-body-lg font-bold py-4 rounded-full shadow-lg flex items-center justify-center gap-sm hover:opacity-90 active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined">route</span>
          Gerar Rota Segura
        </Link>
      </div>

      <BottomNavBar />
    </>
  );
}
