import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-screen justify-center items-center h-screen">
      <h3 className="font-semibold">404 Not Found</h3>
      <p>Halaman tidak ditemukan</p>
      <button
        type="button"
        className="mt-4 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium rounded transition-colors cursor-pointer"
        onClick={() => navigate(-1)}
      >
        Kembali
      </button>
    </div>
  );
}
