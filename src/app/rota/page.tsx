import TopAppBar from "@/components/TopAppBar";
import BottomNavBar from "@/components/BottomNavBar";
import Image from "next/image";
import Link from "next/link";

export default function Rota() {
  return (
    <>
      <TopAppBar />
      <main className="px-margin-mobile md:px-margin-desktop py-lg max-w-5xl mx-auto space-y-lg pb-[100px] mt-[72px] w-full">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-xs">
              Plano de Rota Otimizada
            </h2>
            <p className="font-body-md text-on-surface-variant">
              Carro 01 - Rota Escolar Manhã
            </p>
          </div>
          <div className="flex gap-sm">
            <button className="bg-surface-container px-4 py-2 rounded-lg font-label-md text-label-md text-primary flex items-center gap-2 hover:bg-surface-variant transition-colors">
              <span className="material-symbols-outlined text-[18px]">edit</span>{" "}
              Editar
            </button>
            <Link
              href="/desembarque"
              className="bg-primary px-4 py-2 rounded-lg font-label-md text-label-md text-on-primary flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]">play_arrow</span>{" "}
              Iniciar Rota
            </Link>
          </div>
        </div>

        {/* Summary Grid (Bento Style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {/* Map Card */}
          <div className="md:col-span-2 rounded-xl overflow-hidden shadow-sm border border-surface-variant relative h-[240px]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLPP32YpX9bsU8p0wxiZUQYghJHlDSyh-V9f09ASud9vslrVLAQS-9dtpO8s21Vyj9WLWC8Hxwz-K9byjViotMV79-hrfhHafjCqmVs0X8ANbaKxBj27dw_fnZ8CUZKLVf-1G6Fl7hdaQqiEJZbgUZVf2-Rzv52IlqA6M_dHoRp5KQ87gazx96BNwYgiwjiuKX7vqultVrXahUYP-f-IOnSKUqKQZ-84W_7-68NCFeQGx9hGaqGgL8LRfmRUq_D2j4h4ZhjVIn7k4"
              alt="Mapa da Rota"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 to-transparent p-md flex flex-col justify-end">
              <div className="bg-surface/90 backdrop-blur-sm rounded-lg p-sm inline-flex items-center gap-sm shadow-md max-w-max">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary">
                  <span className="material-symbols-outlined text-[16px]">
                    directions_car
                  </span>
                </div>
                <div>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    Motorista
                  </p>
                  <p className="font-label-md text-label-md text-primary">
                    Carlos Silva
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-md flex flex-col justify-between shadow-sm">
            <div>
              <h3 className="font-label-md text-label-md text-on-surface-variant mb-4">
                Resumo da Viagem
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      schedule
                    </span>
                    <span className="font-body-md">Tempo Estimado</span>
                  </div>
                  <span className="font-headline-md text-headline-md">45m</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined text-[20px]">route</span>
                    <span className="font-body-md">Distância</span>
                  </div>
                  <span className="font-headline-md text-headline-md">12km</span>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-surface-variant">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Custo Estimado
                </span>
                <span className="font-headline-md text-headline-md text-secondary">
                  R$ 38,50
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Security Alerts */}
        <div className="bg-error-container rounded-xl p-md flex items-start gap-md border border-error/20">
          <span className="material-symbols-outlined text-error text-[24px]">
            warning
          </span>
          <div>
            <h4 className="font-label-md text-label-md text-error mb-1">
              Avisos de Segurança Ativos
            </h4>
            <ul className="font-body-md text-on-error-container list-disc list-inside space-y-1">
              <li>Retorno à base necessário após a última parada.</li>
              <li>
                Atenção: Trânsito intenso reportado na Av. Paulista (Atraso estimado:
                +5m).
              </li>
            </ul>
          </div>
        </div>

        {/* Itinerary Timeline */}
        <div>
          <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-primary mb-md">
            Itinerário
          </h3>
          <div className="space-y-sm">
            {/* Stop 1 */}
            <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-md shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary" />
              <div className="flex items-start gap-md">
                <div className="flex flex-col items-center min-w-[60px]">
                  <span className="font-headline-md text-headline-md text-primary">
                    07:15
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Partida
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                      location_on
                    </span>
                    <h4 className="font-label-md text-label-md text-primary">
                      Ponto de Encontro Central
                    </h4>
                  </div>
                  <div className="bg-surface-container-low rounded-lg p-sm mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        <div className="w-8 h-8 rounded-full bg-primary-fixed border-2 border-surface flex items-center justify-center font-label-sm text-on-primary-fixed">
                          LM
                        </div>
                        <div className="w-8 h-8 rounded-full bg-secondary-container border-2 border-surface flex items-center justify-center font-label-sm text-on-secondary-container">
                          JP
                        </div>
                        <div className="w-8 h-8 rounded-full bg-tertiary-fixed border-2 border-surface flex items-center justify-center font-label-sm text-on-tertiary-fixed">
                          AC
                        </div>
                      </div>
                      <span className="font-body-md text-on-surface-variant">
                        3 alunos embarcam
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stop 2 */}
            <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-md shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-outline-variant" />
              <div className="flex items-start gap-md">
                <div className="flex flex-col items-center min-w-[60px]">
                  <span className="font-headline-md text-headline-md text-primary">
                    07:35
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Chegada
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                      school
                    </span>
                    <h4 className="font-label-md text-label-md text-primary">
                      Colégio Objetivo - Unidade Norte
                    </h4>
                  </div>
                  <div className="flex gap-2 mb-3">
                    <span className="bg-error-container text-error px-2 py-1 rounded font-label-sm text-label-sm inline-flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">
                        warning
                      </span>{" "}
                      Desembarque Duplo
                    </span>
                  </div>
                  <div className="bg-surface-container-low rounded-lg p-sm flex flex-col gap-2">
                    <div className="flex items-center justify-between p-2 bg-surface rounded border border-surface-variant">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center font-label-sm text-on-primary-fixed">
                          LM
                        </div>
                        <span className="font-body-md text-primary">Lucas M.</span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Desembarque
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-surface rounded border border-surface-variant">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center font-label-sm text-on-secondary-container">
                          JP
                        </div>
                        <span className="font-body-md text-primary">Julia P.</span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Desembarque
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stop 3 */}
            <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-md shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-outline-variant" />
              <div className="flex items-start gap-md">
                <div className="flex flex-col items-center min-w-[60px]">
                  <span className="font-headline-md text-headline-md text-primary">
                    08:00
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Chegada
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                      school
                    </span>
                    <h4 className="font-label-md text-label-md text-primary">
                      Escola Internacional
                    </h4>
                  </div>
                  <div className="bg-surface-container-low rounded-lg p-sm mt-2 flex flex-col gap-2">
                    <div className="flex items-center justify-between p-2 bg-surface rounded border border-surface-variant">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center font-label-sm text-on-tertiary-fixed">
                          AC
                        </div>
                        <span className="font-body-md text-primary">Amanda C.</span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Desembarque
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Base Return */}
            <div className="bg-surface-container border border-surface-variant border-dashed rounded-xl p-md relative overflow-hidden opacity-70">
              <div className="flex items-start gap-md">
                <div className="flex flex-col items-center min-w-[60px]">
                  <span className="font-headline-md text-headline-md text-on-surface-variant">
                    08:20
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                      local_parking
                    </span>
                    <h4 className="font-label-md text-label-md text-on-surface-variant">
                      Retorno à Base (Garagem Central)
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <BottomNavBar />
    </>
  );
}
