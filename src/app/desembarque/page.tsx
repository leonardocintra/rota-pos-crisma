"use client";

import TopAppBar from "@/components/TopAppBar";
import BottomNavBar from "@/components/BottomNavBar";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Desembarque() {
  const router = useRouter();
  const [confirmedIds, setConfirmedIds] = useState<number[]>([]);

  const passengers = [
    {
      id: 1,
      name: "Lucas Silva",
      class: "Turma 9º Ano B",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCv93Xe9jGke8pKDUG1VSVOGSWvdKDaDxUAnCVKh4uiFzB4Owu8nCRP5f2klOKSZIWjUVaTUaGSNAR7CUptsCG7aJwD3HFmMP69jIqtP9jFobYslUn9sdwEzx2ODZKl-OSOdKshz4d4t0HYzDGUouZFUrV0uiTo23FdekvXDd3O0uDw4XRNZCTvtEXchx3_b_UIBkd44hAez-0Y5sQr6tV5P0WOqz-NBjc3ZOXb2DoIvaiVlp9AvGdXJRqCoIorvq4Mu2qigk9a4GM",
    },
    {
      id: 2,
      name: "Mariana Silva",
      class: "Turma 1º Ano Ensino Médio",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuATaw1PKt7K9uHPChJkqBDKVl_k7MYbklVEcEAU1PNJBKx_WF41iCt7ZbI2Wi2e4gqddlked-Dqnj-fdlK_fi4xiY7PAYrWzARdW5mwqggPoK28Wznosz_bAX3p2ZGAl3JJeIb9v7VB66jhf134_rH8yrQMB_IFrUQdH-ZaLgnSHMOn5ggGC9IR9DyOJ4BxQ4GnKD5aFp_fjsKdXMMtykIA_jfEBDB8c4GUM4ZFVyR0nqF_g55V0KPf_srnTbFCP0plUZnN752lJL4",
    },
  ];

  const toggleConfirm = (id: number) => {
    if (confirmedIds.includes(id)) {
      setConfirmedIds(confirmedIds.filter((cid) => cid !== id));
    } else {
      setConfirmedIds([...confirmedIds, id]);
    }
  };

  return (
    <>
      <TopAppBar />
      <main className="flex-grow px-margin-mobile py-lg flex flex-col gap-lg w-full max-w-2xl mx-auto mt-[72px] pb-[100px]">
        {/* Location Bento Card */}
        <section className="bg-surface-container-lowest rounded-xl p-md shadow-sm border border-surface-variant flex items-start gap-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed opacity-20 rounded-bl-full -mr-8 -mt-8 pointer-events-none" />
          <div className="bg-primary-container text-on-primary-container p-sm rounded-lg flex-shrink-0">
            <span
              className="material-symbols-outlined text-[28px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              location_on
            </span>
          </div>
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-xs">
              Ponto de Desembarque Atual
            </p>
            <h2 className="font-headline-md text-headline-md text-primary">
              Colégio Objetivo
            </h2>
            <div className="flex items-center gap-xs mt-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px]">schedule</span>
              <span className="font-body-md text-body-md text-sm">
                Chegada registrada às 07:45
              </span>
            </div>
          </div>
        </section>

        {/* Safety Rule Reminder */}
        <section className="bg-error-container text-on-error-container rounded-lg p-sm flex items-center gap-sm shadow-sm border border-error/20">
          <span
            className="material-symbols-outlined text-error text-[24px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            warning
          </span>
          <p className="font-label-md text-label-md">
            <strong>Atenção:</strong> Nunca permita que 1 adulto permaneça
            sozinho com apenas 1 adolescente no veículo.
          </p>
        </section>

        {/* Passengers List */}
        <section className="flex flex-col gap-sm">
          <h3 className="font-headline-md text-headline-md text-primary mb-xs">
            Desembarcando ({passengers.length})
          </h3>
          <div className="grid grid-cols-1 gap-sm">
            {passengers.map((passenger) => {
              const isConfirmed = confirmedIds.includes(passenger.id);

              return (
                <div
                  key={passenger.id}
                  onClick={() => toggleConfirm(passenger.id)}
                  className="bg-surface-container-lowest rounded-xl p-sm shadow-sm border border-surface-variant flex items-center justify-between hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-md">
                    <div className="relative">
                      <Image
                        src={passenger.image}
                        alt={passenger.name}
                        width={48}
                        height={48}
                        className="rounded-full object-cover border-2 border-surface h-12 w-12"
                      />
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-secondary rounded-full border-2 border-surface" />
                    </div>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface font-semibold">
                        {passenger.name}
                      </p>
                      <p className="font-body-md text-body-md text-sm text-on-surface-variant">
                        {passenger.class}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                      isConfirmed
                        ? "bg-primary border-primary text-on-primary"
                        : "border-outline-variant bg-surface"
                    }`}
                  >
                    {isConfirmed && (
                      <span
                        className="material-symbols-outlined text-[20px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Actions */}
        <section className="mt-auto pt-lg flex flex-col gap-sm">
          <button
            onClick={() => router.push("/rota")}
            disabled={confirmedIds.length !== passengers.length}
            className={`w-full rounded-full py-md font-label-md text-label-md font-bold shadow-lg flex justify-center items-center gap-sm transition-opacity ${
              confirmedIds.length === passengers.length
                ? "bg-secondary text-on-secondary hover:opacity-90"
                : "bg-surface-variant text-on-surface-variant opacity-50 cursor-not-allowed"
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">check_circle</span>
            Confirmar Desembarque
          </button>
          <button className="w-full bg-transparent text-error rounded-full py-sm font-label-md text-label-md flex justify-center items-center gap-xs hover:bg-error-container/50 transition-colors">
            <span className="material-symbols-outlined text-[18px]">report</span>
            Reportar Intercorrência
          </button>
        </section>
      </main>
      <BottomNavBar />
    </>
  );
}
