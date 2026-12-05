export default function Footer() {
  return (
    <footer className="bg-header-pattern w-full print:hidden">
      <div className="max-w-[1260px] mx-auto px-7 py-7 text-white text-[13px]">
        &copy; {new Date().getFullYear()} <b>Universitas Ibn Khaldun Bogor</b> All Right Reserved. Powered by <b>BASK UIKA</b>
      </div>
    </footer>
  );
}
