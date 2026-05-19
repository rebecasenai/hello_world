export default function Titulo(props:any){
    return(
        <div>
            <h1 className="text-3xl font-bold text-center">
                {props.titulo}
            </h1>
            <h4 className="text-lg text-center text-gray-500">
                {props.subtitulo}
            </h4>
        </div>
    )
}