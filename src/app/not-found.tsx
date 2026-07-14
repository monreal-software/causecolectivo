import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-fondo px-5">
      <div className="text-center max-w-md">
        <p className="font-serif text-8xl sm:text-9xl text-selva/20 leading-none">404</p>
        <h1 className="mt-4 font-serif text-2xl sm:text-3xl text-fondo-oscuro">
          Página no encontrada
        </h1>
        <p className="mt-3 text-texto-secundario">
          Lo sentimos, la página que buscas no existe o fue movida a otro lugar.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-selva text-white font-semibold text-sm hover:bg-bosque transition-colors"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
