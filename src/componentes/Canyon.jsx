import Style from './css/Canyon.module.css'
import ComponenteProps from './ComponenteProps'
import bandeira from '../assets/imagens/Bandeira_Arizona.png'

function Canyon(){
    return(
          <section className={Style.fundo_canyon}>
                <h1>Venha conhecer o Grand Canyon!</h1>
                <ComponenteProps
                  lugar="Grand Canyon"
                  texto="O Grand Canyon impressiona por sua imensa vastidão e cores vibrantes, esculpido ao longo de milhões de anos pelo rio Colorado. Esse parque nacional nos Estados Unidos é um dos maiores cânions do mundo, abrigando fósseis e formações geológicas únicas que revelam a história da Terra. Além das trilhas e mirantes, atrai aventureiros para atividades como rafting e escalada."
                  bandeira={bandeira} />
      
          </section>
    )
  }

  export default Canyon