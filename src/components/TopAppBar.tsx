import Image from "next/image";

export default function TopAppBar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface border-b border-outline-variant shadow-sm flex justify-between items-center px-margin-mobile py-base">
      <div className="flex items-center gap-sm">
        <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant relative">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7Sz8nwk-lZNL3XRLNQmibHxtE5WPPQRzyfQx_Su_FZ3fsbTMCuCz-LiUzZTPlmTOxBgXpw_pDCgtg1wJujU6UMAUw4M7b6HsbOfC65aOE69NipXrGPqk_3ahn2yDExEkURA_6fNIWai2kpb-fHK17i4C2yNGYY9iBJz2S2ElGqXCnIE_pD57UWrWPV1cmTogAqPqQPyrq3kA-p5S3kwlJyYO_606tsz_UB_hoUjrSHJ2o4PQ0ZQIM0E1Q4ux1ovThTqHygm7qjPo"
            alt="Foto do Perfil do Motorista"
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary">
          Rota Segura
        </h1>
      </div>
      <button className="text-on-surface-variant hover:bg-surface-container transition-all rounded-full p-2 flex items-center justify-center opacity-80 scale-95">
        <span className="material-symbols-outlined">notifications</span>
      </button>
    </header>
  );
}
