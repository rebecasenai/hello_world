import BoasVindas from "@/components/BoasVindas";
import Cartao from "@/components/Cartao"; 
import Titulo from "@/components/Titulo";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Titulo titulo="Bem-vindo à nossa aplicação"
       subtitulo="Confira todas as funcionalidades" />
      <BoasVindas nome="John Doe" /> 
      
      <BoasVindas nome="John Doe" /> 
      <Cartao />
    </div>
  )
}