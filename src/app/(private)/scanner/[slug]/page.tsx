export default function ScannerByIdPage({ params }: { params: { slug: string } }) {

    console.log("ScannerByIdPage params:", params);
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-4xl font-bold">Scanner Item: {params.slug}</h1>
      <p className="text-lg">Details about the scanned item will be displayed here.</p>
    </div>
  );
}
