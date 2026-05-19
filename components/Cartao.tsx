export default function Cartao() {
    return (
        <div className="border p-4 rounded-lg shadow w-80">

            <h1 className="text-lg font-bold">
                Titulo do cartão
            </h1>
            <p className="mt-2 text-gray-600">
                Conteúdo do cartão
            </p>
            <div className="flex gap-2 mt-4">
                <button className="bg-blue-500 text-white px-3 py-1 rounded">
                    Ação
                </button>
                <button className="bg-gray-400 text-white px-3 py-1 rounded">
                    Cancelar
                </button>
                <button className="bg-red-500 text-white px-3 py-1 rounded">
                    Excluir
                </button>
            </div>

        </div>
    );
}