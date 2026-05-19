interface BoasVindasProps {
    nome?: string;
    subtitulo: string;
}

export default function BoasVindas(props: BoasVindasProps) {
    return (
        <p className="text-lg text-shadow-2xs">
            Bem vindo a minha página, {props.nome}!
        </p>
    )
}