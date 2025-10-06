export default function ScannerHistoryPage({ params }: { params: { licensePlate: string } }) {

    console.log("ScannerHistoryPage params:", params);
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-4xl font-bold">Historial de escaneos: {params.licensePlate}</h1>
      <p className="text-lg">Detalles sobre el escaneo del vehículo serán mostrados aquí.</p>
    </div>
  );
}
