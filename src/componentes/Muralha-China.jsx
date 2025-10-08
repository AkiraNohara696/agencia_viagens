import Style from './css/Muralha-China.module.css'
import ComponenteProps from './ComponenteProps'
import bandeira from '../assets/imagens/Bandeira_China.png'

function MuralhaChina(){
  return(
      <section className={Style.fundo_china}>
            <h1>Venha conhecer a Muralha da China!</h1>
            <ComponenteProps
              lugar="Muralha da China" 
              texto="A Muralha da China tem mais de 21 mil quilômetros de extensão, com cerca de 7 metros de altura e 4 metros de largura, sendo a maior construção já feita pelo ser humano. Construída ao longo de cerca de 2 mil anos, seu propósito principal foi proteger o império chinês contra invasões de povos nômades. Além dos muros, a estrutura possui torres de vigilância e bastiões, e é considerada um ícone da engenharia militar, atraindo milhões de visitantes ao redor do mundo."
              bandeira={bandeira}/>
  
      </section>
  )
}

export default MuralhaChina;